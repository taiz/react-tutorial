with open("restored.txt", "r", encoding="utf-8") as f:
    text = f.read()

# スペースの代わりに改行を入れる（必要に応じて調整）
text_with_newlines = text.replace(" ", "\n")

# 保存
with open("restored_with_newlines.txt", "w", encoding="utf-8") as f:
    f.write(text_with_newlines)

print("✅ スペースで改行したテキストを restored_with_newlines.txt に保存しました。")
