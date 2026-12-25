"""Verified local source unpacker and launcher. Requires Python 3.12 on Windows."""
import argparse,hashlib,pathlib,subprocess,sys,zipfile
ROOT=pathlib.Path(__file__).resolve().parent
EXPECTED="9c5c67cf055bf96cd55d291bffde9d99ebb795a30aa2809c5b8ca640d3181414"
def unpack():
 archive=ROOT/"megtube-windows-backend-source.zip"
 if hashlib.sha256(archive.read_bytes()).hexdigest()!=EXPECTED:raise SystemExit("Source archive hash mismatch")
 target=ROOT/"WindowsStudio"
 if target.exists():raise SystemExit("WindowsStudio already exists; preserve your configuration and extract a new checkout instead")
 with zipfile.ZipFile(archive) as z:
  for item in z.infolist():
   p=pathlib.PurePosixPath(item.filename)
   if p.is_absolute() or ".." in p.parts or not p.parts or p.parts[0]!="WindowsStudio" or "\\" in item.filename or ":" in item.filename:raise SystemExit("Unsafe archive member")
  z.extractall(ROOT)
 return target
if __name__=="__main__":
 p=argparse.ArgumentParser();p.add_argument("command",choices=["unpack","bridge","desktop","mcp"]);a=p.parse_args()
 target=ROOT/"WindowsStudio"
 if a.command=="unpack":print(unpack())
 else:
  if not target.is_dir():raise SystemExit("Run: python start_windows_studio.py unpack first")
  args={"bridge":["main.py","--web-bridge-port","8765"],"desktop":["main.py"],"mcp":["main.py","--mcp"]}[a.command]
  raise SystemExit(subprocess.call([sys.executable,*args],cwd=target))
