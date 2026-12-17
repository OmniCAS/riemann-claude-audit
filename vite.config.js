import {readFileSync} from 'node:fs';
import {defineConfig} from 'vite';

export default defineConfig({
  base:'./', publicDir:'static',
  plugins:[{name:'discussion-registry',generateBundle(){
    this.emitFile({type:'asset',fileName:'comment-pages.json',source:readFileSync('content/discussions.json','utf8')});
  }}],
  server:{port:10369, strictPort:true},
  build:{target:'es2022'}
});
