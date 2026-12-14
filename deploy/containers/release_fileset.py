"""Fingerprint a build context and finalize the deployable image tags."""
import hashlib
from pathlib import Path
import shutil
import sys

LEGAL_FILES = (
    'legal/config.json', 'legal-manifest.json', 'privacy.html',
    'privacy.en.html', 'terms.html', 'terms.en.html',
)


def fingerprint(directory):
    digest = hashlib.sha256()
    for path in sorted(p for p in directory.rglob('*') if p.is_file()):
        digest.update(path.relative_to(directory).as_posix().encode() + b'\0')
        digest.update(hashlib.sha256(path.read_bytes()).digest())
    return digest.hexdigest()


def write_image_tags(release):
    site = fingerprint(release / 'site')
    bot = fingerprint(release / 'bot')
    # Replace the file so a release staged with rsync --link-dest cannot modify its basis.
    temporary = release / 'images.env.next'
    temporary.write_text(f'SITE_RELEASE={site}\nBOT_RELEASE={bot}\n')
    temporary.replace(release / 'images.env')


if __name__ == '__main__':
    target, legal_source = map(Path, sys.argv[1:])
    for name in LEGAL_FILES:
        destination = target / 'site' / name
        destination.parent.mkdir(parents=True, exist_ok=True)
        with destination.open('xb') as output, (legal_source / name).open('rb') as source:
            shutil.copyfileobj(source, output)
    write_image_tags(target)
