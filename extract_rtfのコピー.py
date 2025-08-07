import re

# RTFファイルの読み込み（Shift_JISやcp932でOK）
with open("textrtf.rtf", "r", encoding="cp932", errors="ignore") as f:
    rtf = f.read()

# RTF中の\'xx形式の16進コードを抽出しバイト列に変換
bytes_list = re.findall(r"\\'([0-9a-fA-F]{2})", rtf)
binary_data = bytes(int(b, 16) for b in bytes_list)

# Shift_JISとしてデコードしてUnicode文字列に変換
text = binary_data.decode("shift_jis", errors="ignore")

# 結果をファイルに書き込み
with open("restored.txt", "w", encoding="utf-8") as out:
    out.write(text)

print("✅ 日本語テキストを restored.txt に保存しました。")
