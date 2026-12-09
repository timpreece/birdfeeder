# Tests

`check.py` is a quick smoke test. It checks every region pack's data (no missing birds, every feeder can attract something, every species can be seen) and then plays the first level of each region to the end, failing on any script error.

```
pip install playwright
playwright install chromium
python tests/check.py             # all regions
python tests/check.py us          # one region
python tests/check.py --shots     # also save screenshots to tests/shots/
```
