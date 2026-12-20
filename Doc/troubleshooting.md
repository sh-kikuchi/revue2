# トラブルシューティング

ハマって解決したことの記録。新しく解決したら、ここに足す。
手順書ごとのハマりどころは、それぞれの「ハマったところ」の節にもある。

- [Ox Content 移行のハマりどころ](guides/ox-content-migration.md#9-ハマりどころまとめ)
- [PWA 化でハマったところ](guides/pwa-setup.md#ハマったところ)
- [Vite+ 移行でハマったところ](guides/vite-plus-migration.md#ハマったところ)

---

## Netlify のビルドが「あるはずのファイル」で `[vite:asset] Could not load ... ENOENT` になる

### 原因

Windows (と macOS の初期設定) はファイル名の大文字・小文字を区別しない。`okayama.jpg` と `okayama.JPG` は手元では同じファイル扱いなので、import の大文字・小文字が違っても動き、`git status` にも差分が出ない。
Netlify は大文字・小文字を区別する Linux でビルドするので、同じ import が `ENOENT` で失敗する。

`assets/images/landscapes/prefectures/` の何枚かで実際に起きた (`.JPG` でコミットされていて、コードは `.jpg` で import していた)。

### 直し方

1. git に記録されている正確な名前を調べる: `git ls-files | grep -i <ファイル名>`
2. `.vue` / `.ts` の import と大文字・小文字を見比べる
3. 大文字・小文字だけが違うなら、`git mv` を 2 回に分けて名前を変える (1 回で大文字・小文字だけ変えても、Windows / macOS では何も起きない)
   ```bash
   git mv Foo.JPG foo_tmp.JPG
   git mv foo_tmp.JPG foo.jpg
   ```
4. 次のビルドの失敗を待たずにまとめて調べるなら、`@/assets/...` の import をすべて `git ls-files` と完全一致で照らし合わせる
