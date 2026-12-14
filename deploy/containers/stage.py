"""Stage the production allowlist and calculate independent image tags."""
import argparse
import os
from pathlib import Path
import shutil
import sys

from release_fileset import LEGAL_FILES, write_image_tags

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'scripts'))
from release_files import ROOT, release_files


def copy_context(destination, inputs):
    for name, source in inputs.items():
        target = destination / name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, target)
        os.utime(target, (0, 0))


def stage(destination, keep_live_legal):
    deployment = ROOT / 'deploy' / 'containers'
    site = {name: ROOT / name for name in release_files() if not keep_live_legal or name not in LEGAL_FILES}
    site['Dockerfile'] = deployment / 'site.Dockerfile'
    bot = {name: ROOT / 'telegram-bot' / name for name in ('Dockerfile', 'bot.py', 'question-bank.json')}
    copy_context(destination / 'site', site)
    copy_context(destination / 'bot', bot)
    for name in ('compose.yaml', 'release.sh', 'release_fileset.py'):
        shutil.copyfile(deployment / name, destination / name)
    if keep_live_legal:
        (destination / 'keep-live-legal').touch()
    write_image_tags(destination)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('destination', type=Path)
    parser.add_argument('--keep-live-legal', action='store_true')
    args = parser.parse_args()
    stage(args.destination, args.keep_live_legal)
