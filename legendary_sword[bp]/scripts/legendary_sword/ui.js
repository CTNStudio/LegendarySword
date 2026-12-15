import { world } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
import { trinketPage } from "./trinkets/trinket_ui.js"
import { showTasksIndex } from "./tasks/task_ui.js"
import { articleIndex } from "./articles/article.js"

export function showMenuIndex(player){
  let menuPage=new ActionFormData();
  let trinket = player.getDynamicProperty("legendary_sword:trinket");
  let trinketName={
    rawtext:[{translate:"ls.text.trinket_menu",with:{rawtext:[{translate:`item.${trinket}`}]}}]
  }
  menuPage.title("%ls.text.MenuIndexTitle");
  menuPage.body("%ls.text.MenuIndex.1");
  menuPage.body("%ls.text.MenuIndex.2");
  menuPage.button("%ls.text.menu.tasks","textures/ui/task_menu");
  menuPage.button("%ls.text.menu.articles","textures/ui/article_menu");
  if(trinket==undefined) menuPage.button("%ls.text.menu.no_trinket","textures/ui/trinket_menu");
  else menuPage.button(trinketName,`textures/ui/trinkets/${trinket.split(":")[1]}`);
  menuPage.divider();
  menuPage.button("%ls.text.menu.copyright","textures/ui/copyright_menu");
  menuPage.button("%ls.text.menu.update","textures/ui/update_menu");
  menuPage.show(player).then((response)=>{
    if(response.canceled) return;
    switch(response.selection){
      case 0:
        showTasksIndex(player);
        break;
      case 1:
        articleIndex(player);
        break;
      case 2:
        if(trinket!=undefined){
          trinketPage(player,trinket);
        }
        break;
      case 3:
        copyright(player);
        break;
      case 4:
        update(player);
        break;
    }
  })
}

function copyright(player){
  let copyrightPage=new ActionFormData();
  copyrightPage.title("%ls.text.menu.copyright");
  let copyrightBody={
    rawtext:[]
  }
  for(let i=1;i<=34;i++){
    copyrightBody.rawtext.push({translate:`%ls.text.copyright.${i}`},{text: "\n"})
  }
  copyrightPage.body(copyrightBody);
  copyrightPage.button("%ls.text.return_to_menu");
  copyrightPage.show(player).then((response)=>{
    if(response.canceled) return;
    showMenuIndex(player);
  })
}

function update(player){
  let updatePage=new ActionFormData();
  updatePage.title("%ls.text.menu.update");
  let updateBody={
    rawtext:[]
  }
  for(let i=1;i<=7;i++){
    updateBody.rawtext.push({translate:`%ls.text.update.${i}`},{text: "\n"})
  }
  updatePage.body(updateBody);
  updatePage.button("%ls.text.return_to_menu");
  updatePage.show(player).then((response)=>{
    if(response.canceled) return;
    showMenuIndex(player);
  })
}

world.afterEvents.itemUse.subscribe((event)=>{
  const player=event.source;
  const itemStack=event.itemStack;
  if(itemStack.typeId=="legendary_sword:forgotten_book"){
    showMenuIndex(player);
  }
})