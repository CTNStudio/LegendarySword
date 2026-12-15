import { system } from "@minecraft/server";
import { giveLoot } from "./basic_api.js";
import { ArticleData } from "./articles/article_data.js";
import { showArticle } from "./articles/article.js";

system.beforeEvents.startup.subscribe((event)=>{
  event.itemComponentRegistry.registerCustomComponent("legendary_sword:article_unlocker",{
    onUse(event,p){
      const { source, itemStack } = event;
      const player=event.source;
      let article=ArticleData[p.params.article_id-1];
      showArticle(player,article);
      if(!player.hasTag(`ls:unlocked_article.${article.article_id}`)){
        player.addTag(`ls:unlocked_article.${article.article_id}`);
        player.sendMessage({rawtext:[{translate:"ls.text.unlock_article",with:{rawtext:[{translate:`ls.text.article.${article.article_id}.title`}]}}]})
      }
    }
  });
  event.itemComponentRegistry.registerCustomComponent("legendary_sword:lootbag",{
    onUse(event,p){
      const { source, itemStack } = event;
      const player=event.source;
      const dimension=player.dimension;
      const location=player.location;
      if(itemStack.amount-1<=0){
        player.getComponent("minecraft:equippable").setEquipment("Mainhand")
      }
      else{
        itemStack.amount-=1;
        player.getComponent("minecraft:equippable").setEquipment("Mainhand",itemStack)
      }
      giveLoot(player,p.params.loot)
    }
  });
  //Ignite effect, AI migrated from ls_v1/ignite_on_hit.js with human review
  event.itemComponentRegistry.registerCustomComponent("legendary_sword:ignite_on_hit",{
    onHitEntity(event,p){
      event.hitEntity.setOnFire(p.params?.seconds ?? 1)
    }
  });
  event.blockComponentRegistry.registerCustomComponent("legendary_sword:doll",{
    onPlayerBreak: (event) => {
      const { player, block, dimension } = event;
      let location = block.location;
      dimension.playSound("doll.break_click", location, { volume: 1.0, pitch: 1.0 });
    },
    onPlayerInteract: (event) => {
      const { player, block, dimension } = event;
      let location = block.location;
      dimension.playSound("doll.break_click", location, { volume: 1.0, pitch: 1.0 });
    }
  });
})