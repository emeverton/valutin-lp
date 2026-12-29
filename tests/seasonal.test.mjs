import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createRequire} from 'node:module';
import vm from 'node:vm';
import {test} from 'node:test';
const require=createRequire(import.meta.url),ts=require('typescript'),exp={};
const source=readFileSync(new URL('../app/lib/seasonal.ts',import.meta.url),'utf8');
vm.runInNewContext(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{exports:exp,Intl,Date});
test('calendar switches in Sao Paulo through December and returns evergreen in 2027',()=>{
 for(const [date,label] of [['2026-09-20T02:59:59Z','PRIMAVERA VALUTIN'],['2026-09-20T03:00:00Z','DIA DAS CRIANÇAS'],['2026-10-12T12:00:00Z','DIA DAS CRIANÇAS'],['2026-10-13T03:00:00Z','PRIMAVERA · OCASIÕES ESPECIAIS'],['2026-11-01T03:00:00Z','CURADORIA DE FIM DE ANO'],['2026-12-01T03:00:00Z','NATAL VALUTIN'],['2026-12-26T03:00:00Z','BOAS FESTAS'],['2027-01-01T03:00:00Z','CURADORIA VALUTIN']])assert.equal(exp.seasonalCampaign(new Date(date)).label,label,date);
});
test('Christmas navigation follows the campaign dates in São Paulo',()=>{
 for(const [date,active] of [['2026-12-01T02:59:59Z',false],['2026-12-01T03:00:00Z',true],['2026-12-26T02:59:59Z',true],['2026-12-26T03:00:00Z',false]]) {
  assert.equal(exp.isChristmasCampaignActive(new Date(date)),active,date);
 }
});
test('year-end closure notice runs through January 3 in São Paulo', () => {
 for (const [date, active] of [
  ['2026-12-29T02:59:59Z', false],
  ['2026-12-29T03:00:00Z', true],
  ['2026-12-30T03:00:00Z', true],
  ['2027-01-04T02:59:59Z', true],
  ['2027-01-04T03:00:00Z', false],
 ]) assert.equal(exp.isYearEndClosureNoticeActive(new Date(date)), active, date);
});
test('Christmas highlights the requested blue overalls, pink shorts and blue dress for babies',()=>{
 const christmas=exp.seasonalCampaign(new Date('2026-12-01T12:00:00-03:00'));
 assert.deepEqual(Array.from(christmas.babyProductHandles),[
  'vestido-maternelli-vermelho-vlt-josi002ct',
  'macacao-curto-pima-bordado-vermelho-vlt25-bd023bb',
  'composicao-auriel-orquidea-vermelha',
  'jardineira-fleece-vermelha-vlt-ro085bb',
  'macacao-curto-aviao-bordado-vermelho-pv24-25kil010bb',
  'jardineira-cargo-listras-azuis-pv26-27ge009bb',
  'shorts-algodao-rosa',
  'vestido-casinha-abelha-azul-vlt-nad004bb',
 ]);
});
test('Christmas includes both requested children’s outfits with their supplied photos',()=>{
 const christmas=exp.seasonalCampaign(new Date('2026-12-01T12:00:00-03:00'));
 assert.deepEqual(Array.from(christmas.childOutfits,outfit=>outfit.slug),[
  'camisa-bege-bermuda-verde',
  'polo-branca-bermuda-marinho',
 ]);
 for(const outfit of christmas.childOutfits)assert.ok(existsSync(new URL(`../public${outfit.image}`,import.meta.url)),outfit.image);
 assert.deepEqual(Array.from(christmas.childOutfits[1].pieces,piece=>piece.handle),[
  'polo-algodao-pima-pf045ct-branca',
  'bermuda-marinho-bolsos-frontais',
 ]);
});
test('all catalog photos exist and every product has price data or an explicit consultation state',()=>{
 const products=JSON.parse(readFileSync(new URL('../app/lib/catalog.json',import.meta.url),'utf8'));
 assert.equal(products.length,234);assert.equal(new Set(products.map(p=>p.handle)).size,234);
 for(const p of products){
  assert.ok(p.price === null || p.price>0);assert.ok(p.sizes.length);
  assert.equal(p.images.length,p.imageLabels.length,`${p.handle}: labels`);
  assert.equal(p.images.length,p.displayImages.length,`${p.handle}: display images`);
  for(const photo of [...p.images,...p.displayImages])assert.ok(existsSync(new URL(`../public${photo}`,import.meta.url)),photo);
 }
});
test('the red laise dress is featured in the children Christmas selection',()=>{
 const christmas=exp.seasonalCampaign(new Date('2026-12-01T12:00:00-03:00'));
 const handle='vestido-laise-babados-vermelho-vlt-ange009ct';
 const products=JSON.parse(readFileSync(new URL('../app/lib/catalog.json',import.meta.url),'utf8'));
 assert.ok(christmas.productHandles.includes(handle));
 assert.equal(christmas.babyProductHandles.includes(handle),false);
 assert.equal(products.find(product=>product.handle===handle).category,'crianca');
});
test('the Christmas selection uses the off-white floral dress and the green collar dress',()=>{
 const christmas=exp.seasonalCampaign(new Date('2026-12-01T12:00:00-03:00'));
 assert.ok(christmas.productHandles.includes('vestido-malha-floral-vlt-geni015ct-off-white'));
 assert.ok(christmas.productHandles.includes('vestido-floral-gola-verde'));
 assert.ok(!christmas.productHandles.includes('vestido-malha-floral-vlt-geni015ct-azul-marinho'));
});
