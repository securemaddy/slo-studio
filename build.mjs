import {readFileSync,writeFileSync} from 'node:fs';
const read=file=>readFileSync(file,'utf8');
const png=readFileSync('reliability-by-the-slice.png').toString('base64');
const html=read('shell.html')
 .replace('</style>',()=>read('pizza.css')+read('learning.css')+'\n</style>')
 .replace('<script>',()=>read('pizza.html').replace('ARTWORK_BASE64',png)+'\n<script>')
 .replace('/*MODEL*/',()=>read('model.js'))
 .replace('/*VIEW*/',()=>read('learning.js')+'\n'+read('assistant.js')+'\n'+read('view.js')+'\n'+read('pizza.js'));
writeFileSync('index.html',html);
