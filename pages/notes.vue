<script setup>
import { marked } from "marked";
import "revuekitz/dist/style.css";
import { BasicButton, PageTitle, MultiLineField, FileField } from "revuekitz";
import { TabPanel } from "revuekitz";
import { LayoutWrapper } from "revuekitz";
import _ from "lodash";
const debounce = _.debounce;

const textarea = ref("## text");
// convert to HTML
const compiledMarkdown = computed(() => marked(textarea.value));
// update state
const stateUpdate = debounce((e) => {
  textarea.value = e.target.value;
}, 1000);
//download
const downloadMarkdown = () => {
  const editArea = document.getElementById("editArea").value;
  let blob = new Blob([editArea], { type: "text/markdown" });
  let link = document.createElement("a");
  link.href = window.URL.createObjectURL(blob);
  link.download = "output.md";
  link.click();
};
//upload
const uploadMarkdown = (e) => {
  const mdInput = document.getElementById("mdInput");
  const file = mdInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      textarea.value = e.target.result;
    };
    reader.readAsText(file);
  }
};
</script>
<template>
  <LayoutWrapper>
    <div class="page-title"><PageTitle>Markdown to HTML</PageTitle></div>
    <!-- <div class=" text-center">PCでご利用頂けます。</div> -->
    <div class="">
      <TabPanel :tabs="['EDIT', 'PREVIEW']" :width="300" class="tab">
        <template v-slot:content0>
          <div class="action-link pc">
            <BasicButton
              type="button"
              :style="{ margin: '10px', color: 'white', backgroundColor: 'blue' }"
              v-on:click="downloadMarkdown"
              >ダウンロード</BasicButton
            >
          </div>
          <div>
            <MultiLineField
              v-model="textarea"
              id="editArea"
              class="edit-area"
              :rows="50"
              :cols="100"
              @input="stateUpdate(textarea)"
            ></MultiLineField>
          </div>
        </template>
        <template v-slot:content1>
          <div class="action-link">
            <div class="pc">
              <FileField id="mdInput" @change="uploadMarkdown">ファイル選択</FileField>
            </div>
            <BasicButton
              type="button"
              :style="{ margin: '10px', color: 'white', backgroundColor: 'blue' }"
              onclick="window.print();"
              >印刷/PDF</BasicButton
            >
          </div>
          <div class="markdown-area" v-html="compiledMarkdown"></div>
        </template>
      </TabPanel>
    </div>
  </LayoutWrapper>
</template>
<style>
.tab {
  max-width: 850px;
  margin: 0 auto;
}
.action-link {
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  text-align: right;
  padding-bottom: 15px;
}
code {
  color: #f66;
}
/* for PC */
@media (min-width: 769px) {
  .edit-area,
  .markdown-area {
    display: block;
    width: 210mm; /* A4横幅 */
    height: 297mm; /* A4縦幅 */
    margin: 0 auto;
    resize: vertical;
    border: transparent;
    border-radius: 15px;
    padding: 30px !important;
    background-color: whitesmoke;
  }
  .sp {
    display: none;
  }
}
/* for smartphone */
@media (max-width: 768px) {
  .edit-area,
  .markdown-area {
    display: block;
    box-sizing: border-box; /* padding を含めて 100% に収める */
    width: 100%;
    margin: 0 auto;
    resize: vertical;
    border: transparent;
    border-radius: 15px;
    padding: 30px !important;
    background-color: whitesmoke;
  }
  .pc {
    height: 100cm;
    display: none;
  }
}

/* print / PDF */
@page {
  size: A4 portrait;
  margin: 15mm;
}
@media print {
  header,
  footer,
  nav,
  .page-title,
  .action-link,
  .revuekitz-tab-panel > ul {
    display: none !important;
  }
  /* レイアウトの main は高さ固定でスクロールするため、全文が印刷されるよう解除する */
  main {
    height: auto !important;
    overflow: visible !important;
    background: none !important;
  }
  .revuekitz-tab-panel > div {
    border: none;
  }
  .markdown-area {
    box-sizing: border-box;
    width: auto !important;
    height: auto !important;
    margin: 0;
    padding: 0 !important;
    border-radius: 0;
    background: none;
    overflow-wrap: anywhere;
  }
  .markdown-area pre {
    white-space: pre-wrap;
  }
  .markdown-area img,
  .markdown-area table {
    max-width: 100%;
  }
}
</style>
