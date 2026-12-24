"""Build the targeted Shogun exposure overlay from the running b1c776c assets."""
import hashlib
import sys
from pathlib import Path

OLD_CHUNK = "p__FutureTradeAnalysis__FutureNameCodeExposureQuery__index.a8829e31.async.js"
OLD_RUNTIME = "umi.59a8207c.js"
ASSET_SHA256 = {
    "index.html": "497c362b128df54ede8de0a324b3d1fc4d8ea9d400f13f30cb3a035173e47568",
    OLD_RUNTIME: "4521841f3dbe3a4398def07c3bf41133df4510a411ec0366fef596218a391767",
    OLD_CHUNK: "bd96e3387ea10675abfa13edf00287b1a48ec3fa4bf00b09fae168a764ab4b95",
}


def replace_once(text, old, new):
    if text.count(old) != 1:
        raise ValueError("Unexpected bundle structure")
    return text.replace(old, new, 1)


def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()[:12]


def build(source, dest):
    assets = {}
    for filename, expected in ASSET_SHA256.items():
        value = (source / filename).read_bytes()
        if hashlib.sha256(value).hexdigest() != expected:
            raise ValueError(f"Unexpected deployed asset checksum for {filename}")
        assets[filename] = value.decode()

    component = Path(__file__).with_name("table-module.js").read_text()
    chunk = replace_once(
        assets[OLD_CHUNK],
        "E=S,x=function(){var m=[",
        "E=S;\n" + component + '\nvar x=function(){var m=[{key:"settlementExposure",'
        'label:"日终品种敞口",children:(0,u.jsx)(SettlementExposureTable,{})},',
    )
    chunk = replace_once(chunk, "\\u6C47\\u603B\\u54C1\\u79CD\\u6743\\u91CD/\\u624B\\u6570\\u5206\\u6790",
                         "最新信号权重和手数")
    chunk = replace_once(chunk, 'defaultActiveKey:"strategyExposure"', 'defaultActiveKey:"settlementExposure"')
    chunk_hash = digest(chunk)
    chunk_name = OLD_CHUNK.replace("a8829e31", chunk_hash)
    runtime = replace_once(assets[OLD_RUNTIME], '163:"a8829e31"', f'163:"{chunk_hash}"')
    runtime_name = f"umi.{digest(runtime)}.js"
    index = replace_once(assets["index.html"], OLD_RUNTIME, runtime_name)

    dest.mkdir(parents=True, exist_ok=True)
    for filename, payload in ((chunk_name, chunk), (runtime_name, runtime), ("index.html", index)):
        (dest / filename).write_bytes(payload.encode())
    print(chunk_name)
    print(runtime_name)


if __name__ == "__main__":
    build(Path(sys.argv[1]), Path(sys.argv[2]))
