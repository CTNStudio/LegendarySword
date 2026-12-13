import { giveItem } from "../basic_api.js"

export function checkTasks(task,player,autoClaimAward){
  const inventory=player.getComponent("minecraft:inventory").container;
  const requirements=task.requirement;
  const taskId=task.task_id;
  const taskName=task.task_name;
  const playerName=player.name;
  let meet_all_items=false;
  let meet_any_items=false;
  let meet_all_tag_items=false;
  let meet_any_tag_items=false;
  if(requirements.get_all_items){
    let meet_requirements_all_item=[]
    for(let i=0;i<requirements.get_all_items.length;i++){
      let require_item=requirements.get_all_items[i].item_id;
      let require_amount=requirements.get_all_items[i].count;
      let amount=0;
      for(let i=0;i<inventory.size;i++){
        let itemInSlot=inventory.getItem(i);
        if(itemInSlot!==undefined&&itemInSlot.typeId==require_item) amount+=itemInSlot.amount;
      }
      if(amount>=require_amount) meet_requirements_all_item.push(require_item);
    }
    if(meet_requirements_all_item.length==requirements.get_all_items.length) meet_all_items=true;
  }
  else meet_all_items=true;
  if(requirements.get_any_items){
    let meet_requirements_any_item=[]
    for(let i=0;i<requirements.get_any_items.length;i++){
      let require_item=requirements.get_any_items[i].item_id;
      let require_amount=requirements.get_any_items[i].count;
      let amount=0;
      for(let i=0;i<inventory.size;i++){
        let itemInSlot=inventory.getItem(i);
        if(itemInSlot!==undefined&&itemInSlot.typeId==require_item) amount+=itemInSlot.amount;
      }
      if(amount>=require_amount) meet_requirements_any_item.push(require_item);
    }
    if(meet_requirements_any_item.length>0) meet_any_items=true;
  }
  else meet_any_items=true;
  if(requirements.get_all_tag_items){
    let meet_requirements_tag_item=[]
    for(let i=0;i<requirements.get_all_tag_items.length;i++){
      let require_tag=requirements.get_all_tag_items[i].tag_id;
      let require_amount=requirements.get_all_tag_items[i].count;
      let amount=0;
      for(let i=0;i<inventory.size;i++){
        let itemInSlot=inventory.getItem(i);
        if(itemInSlot!==undefined&&itemInSlot.hasTag(require_tag)) amount+=itemInSlot.amount;
      }
      if(amount>=require_amount) meet_requirements_tag_item.push(require_tag);
    }
    if(meet_requirements_tag_item.length==requirements.get_all_tag_items.length) meet_all_tag_items=true;
  }
  else meet_all_tag_items=true;
  if(requirements.get_any_tag_items){
    let meet_requirements_any_tag_item=[]
    for(let i=0;i<requirements.get_any_tag_items.length;i++){
      let require_tag=requirements.get_any_tag_items[i].tag_id;
      let require_amount=requirements.get_any_tag_items[i].count;
      let amount=0;
      for(let i=0;i<inventory.size;i++){
        let itemInSlot=inventory.getItem(i);
        if(itemInSlot!==undefined&&itemInSlot.hasTag(require_tag)) amount+=itemInSlot.amount;
      }
      if(amount>=require_amount) meet_requirements_any_tag_item.push(require_tag);
    }
    if(meet_requirements_any_tag_item.length>0) meet_any_tag_items=true;
  }
  else meet_any_tag_items=true;
  if(meet_any_items&&meet_all_items&&meet_all_tag_items&&meet_any_tag_items){
    player.addTag(`ls:completed_task.${taskId}`)
    if(autoClaimAward) giveAward(player,task);
    world.sendMessage({rawtext:[{translate:"ls.text.finish_task_broadcast",with:{rawtext:[{text:`${playerName}`},{translate:taskName}]}}]})
    return true;
  }
  else{
    player.sendMessage("%ls.text.unfinish_task");
    return false;
  }
}

export function giveAward(player,task){
  const inventory=player.getComponent("minecraft:inventory").container;
  const award=task.award;
  const taskId=task.task_id;
  player.addTag(`ls:claimed_award.${taskId}`)
  if(award.get_items){
    for(let i=0;i<award.get_items.length;i++){
      let typeId=award.get_items[i].item_id;
      let count=award.get_items[i].count;
      giveItem(player,typeId,count)
    }
  }
  if(award.add_xp){
    let xp=award.add_xp;
    player.addExperience(xp)
  }
  if(award.give_tag){
    player.addTag(award.give_tag)
  }
}