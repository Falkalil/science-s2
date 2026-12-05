# يبني APK المعمل للفصل الثاني من APK معمل الفصل الأول: يستبدلُ assets واسمَ الحزمة والتطبيق، ثم يوقّعُه (v1 + v2)
import zipfile, struct, hashlib, os, subprocess, sys, datetime, io
from cryptography import x509
from cryptography.x509.oid import NameOID
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives.serialization import pkcs12
SRC, DIST, OUT = '/tmp/sciencelab.apk', '/home/claude/lab2/dist', '/home/claude/apk/sciencelab-s2.apk'
W = '/home/claude/apk'
src = zipfile.ZipFile(SRC)
man = src.read('AndroidManifest.xml'); arsc = src.read('resources.arsc')
o16, n16 = 'sa.scilab.app'.encode('utf-16-le'), 'sa.sclab2.app'.encode('utf-16-le')
assert man.count(o16) == 1 and arsc.count(o16) == 1; man = man.replace(o16, n16); arsc = arsc.replace(o16, n16)
oname = 'معمل العلوم'.encode(); nname = 'معمل علوم ٢'.encode(); assert len(nname) <= len(oname)
old = bytes([len('معمل العلوم'), len(oname)]) + oname + b'\0'; assert arsc.count(old) == 1
new = bytes([len('معمل علوم ٢'), len(nname)]) + nname + b'\0' + b'\0' * (len(oname) - len(nname)); arsc = arsc.replace(old, new)
# ---- مفتاح التوقيع (يُحفظ لإعادة الاستخدام في التحديثات) ----
kp = W + '/lab-s2.key.pem'; cp = W + '/lab-s2.cert.pem'
if not os.path.exists(kp):
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    nm = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, 'Fahad Al-Shaikhi'), x509.NameAttribute(NameOID.ORGANIZATION_NAME, 'Falkalil')])
    cert = x509.CertificateBuilder().subject_name(nm).issuer_name(nm).public_key(key.public_key()).serial_number(x509.random_serial_number()).not_valid_before(datetime.datetime(2026, 1, 1)).not_valid_after(datetime.datetime(2076, 1, 1)).sign(key, hashes.SHA256())
    open(kp, 'wb').write(key.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8, serialization.NoEncryption())); open(cp, 'wb').write(cert.public_bytes(serialization.Encoding.PEM))
key = serialization.load_pem_private_key(open(kp, 'rb').read(), None); cert = x509.load_pem_x509_certificate(open(cp, 'rb').read())
open(W + '/ks.p12', 'wb').write(pkcs12.serialize_key_and_certificates(b'lab', key, cert, None, serialization.BestAvailableEncryption(b'labpass')))
# ---- zip غير موقّع ----
tmp = W + '/unsigned.apk'
with zipfile.ZipFile(tmp, 'w') as z:
    for i in src.infolist():
        n = i.filename
        if n.startswith('META-INF/') or n.startswith('assets/'): continue
        data = man if n == 'AndroidManifest.xml' else arsc if n == 'resources.arsc' else src.read(n)
        zi = zipfile.ZipInfo(n, (2026, 1, 1, 0, 0, 0)); zi.compress_type = zipfile.ZIP_STORED if n == 'resources.arsc' or i.compress_type == 0 else zipfile.ZIP_DEFLATED
        z.writestr(zi, data)
    for root, _, fs in os.walk(DIST):
        for f in sorted(fs):
            p = os.path.join(root, f); zi = zipfile.ZipInfo('assets/' + os.path.relpath(p, DIST), (2026, 1, 1, 0, 0, 0)); zi.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(zi, open(p, 'rb').read())
# ---- v1 ----
subprocess.run(['jarsigner', '-keystore', W + '/ks.p12', '-storetype', 'PKCS12', '-storepass', 'labpass', '-sigalg', 'SHA256withRSA', '-digestalg', 'SHA-256', '-sigfile', 'LAB', tmp, 'lab'], check=True, capture_output=True)
# ---- محاذاة ٤ بايت للملفّاتِ غيرِ المضغوطة ----
al = W + '/aligned.apk'; zin = zipfile.ZipFile(tmp)
with open(al, 'wb') as f:
    cds = []
    for i in zin.infolist():
        raw_hdr_off = i.header_offset; fin = zin.fp; fin.seek(raw_hdr_off); h = fin.read(30); nl, el = struct.unpack('<HH', h[26:30]); fin.seek(raw_hdr_off + 30 + nl + el); comp = fin.read(i.compress_size)
        name = i.filename.encode('utf-8'); off = f.tell(); extra = b''
        if i.compress_type == 0:
            pad = (4 - (off + 30 + len(name)) % 4) % 4; extra = b'\0' * pad
        flags = i.flag_bits & ~0x08
        dt = ((i.date_time[0] - 1980) << 9 | i.date_time[1] << 5 | i.date_time[2], i.date_time[3] << 11 | i.date_time[4] << 5 | i.date_time[5] // 2)
        f.write(struct.pack('<IHHHHHIIIHH', 0x04034b50, 20, flags, i.compress_type, dt[1], dt[0], i.CRC, i.compress_size, i.file_size, len(name), len(extra)) + name + extra + comp)
        cds.append(struct.pack('<IHHHHHHIIIHHHHHII', 0x02014b50, 20, 20, flags, i.compress_type, dt[1], dt[0], i.CRC, i.compress_size, i.file_size, len(name), 0, 0, 0, 0, 0, off) + name)
    cd_off = f.tell(); cd = b''.join(cds); f.write(cd)
    f.write(struct.pack('<IHHHHIIH', 0x06054b50, 0, 0, len(cds), len(cds), len(cd), cd_off, 0))
# ---- v2 ----
d = open(al, 'rb').read(); eocd_off = d.rfind(b'PK\x05\x06'); cd_size, cd_off = struct.unpack('<II', d[eocd_off + 12:eocd_off + 20])
secs = [d[:cd_off], d[cd_off:cd_off + cd_size], d[eocd_off:]]
chunks = []
for s in secs:
    for k in range(0, len(s), 1 << 20):
        c = s[k:k + (1 << 20)]; chunks.append(hashlib.sha256(b'\xa5' + struct.pack('<I', len(c)) + c).digest())
top = hashlib.sha256(b'\x5a' + struct.pack('<I', len(chunks)) + b''.join(chunks)).digest()
LP = lambda b: struct.pack('<I', len(b)) + b; ALG = 0x0103
certder = cert.public_bytes(serialization.Encoding.DER)
signed = LP(LP(struct.pack('<I', ALG) + LP(top))) + LP(LP(certder)) + LP(b'')
sig = key.sign(signed, padding.PKCS1v15(), hashes.SHA256())
pub = key.public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
signer = LP(signed) + LP(LP(struct.pack('<I', ALG) + LP(sig))) + LP(pub)
val = LP(LP(signer)); pair = struct.pack('<Q', 4 + len(val)) + struct.pack('<I', 0x7109871a) + val
size = len(pair) + 8 + 16; blk = struct.pack('<Q', size) + pair + struct.pack('<Q', size) + b'APK Sig Block 42'
eocd = bytearray(d[eocd_off:]); struct.pack_into('<I', eocd, 16, cd_off + len(blk))
open(OUT, 'wb').write(d[:cd_off] + blk + d[cd_off:cd_off + cd_size] + bytes(eocd))
print('ok', OUT, os.path.getsize(OUT) // 1024 // 1024, 'MB')
