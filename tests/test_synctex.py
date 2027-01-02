"""SyncTeX path normalization and bidirectional lookup regressions."""

from tinyleaf._vendor import synctex


SAMPLE = """Input:1:arxiv/./paper.tex
Input:2:arxiv/./sections/intro.tex
Magnification:1000
Unit:1
X Offset:0
Y Offset:0
{1
(1,1:100,200:50,10,2
(2,1:120,220:60,12,3
}1
"""


def test_embedded_dot_segments_are_normalized(tmp_path):
    path = tmp_path / "main.synctex"
    path.write_text(SAMPLE, encoding="utf-8")

    data = synctex.parse_synctex(str(path))

    assert data.inputs[1] == "arxiv/paper.tex"
    assert data.inputs[2] == "arxiv/sections/intro.tex"


def test_forward_and_inverse_round_trip_with_normalized_path(tmp_path):
    path = tmp_path / "main.synctex"
    path.write_text(SAMPLE, encoding="utf-8")
    data = synctex.parse_synctex(str(path))

    forward = synctex.forward_search(data, "./arxiv/paper.tex", 1)

    assert forward is not None
    inverse = synctex.inverse_search(data, forward["page"], forward["x"], forward["y"])
    assert inverse == {"file": "arxiv/paper.tex", "line": 1}
