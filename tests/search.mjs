import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parse,matches,state} from '../engine.js'

const chats = [{name:'Team',msgs:parse('Ali: Review Room 5?\nLea: Review confirmed Room 8\nAli: Review moved again')}]
test('Android and iOS timestamps, continuation lines',()=>{
  const messages=parse('12/10/26, 3:00 pm - Ana: Robotics?\nRoom 4\n[12/10/26, 4:00:22 PM] Ben: Yes')
  assert.equal(messages.length,2)
  assert.equal(messages[0][2],'Robotics?\nRoom 4')
  assert.equal(messages[1][0],'Ben')
})
test('relevance versus latest',()=>{
  assert.equal(matches(chats,'review room',0)[0].j,1)
  assert.equal(matches(chats,'review room',0,true)[0].j,2)
})
test('literal search',()=>assert.deepEqual(matches(chats,'"room 5"',0).map(hit=>hit.j),[0]))
test('unrelated query returns nothing',()=>assert.equal(matches(chats,'tangerine',0).length,0))
test('uncertain booking',()=>assert.equal(state('Not confirmed yet'),'Possibly pending'))
test('keep imported results separate',()=>assert.equal(matches([...chats,{...chats[0],sample:true}],'review',-1).length,3))
test('Hindi search',()=>assert.equal(matches([{name:'Team',msgs:parse('Sam: कल मिलते हैं')}],'कल',0).length,1))
test('sender search',()=>assert.equal(matches(chats,'Lea',0)[0].j,1))
