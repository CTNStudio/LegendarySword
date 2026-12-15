import { world } from "@minecraft/server";
import { MessageFormData } from "@minecraft/server-ui";
import { giveItem } from "../basic_api.js";
import { showMenuIndex } from "../ui.js";

export function trinketPage(player,trinket){
  let TrinketPage = new MessageFormData();
  let trinketDiscription={
    rawtext:[{translate:`ls.text.introduction.${trinket}`},{text: "\n"},{translate:"ls.text.trinket_effects",with:{rawtext:[{translate:`ls.text.trinket_effects.${trinket}`}]}}]
  }
  TrinketPage.title({translate:"ls.text.trinket_menu",with:{rawtext:[{translate:`item.${trinket}`}]}});
  TrinketPage.body(trinketDiscription);
  TrinketPage.button1("%ls.text.remove_trinket");
  TrinketPage.button2("%ls.text.return_to_menu");
  TrinketPage.show(player).then((response)=>{
    switch(response.selection){
      case 0:
        giveItem(player,trinket,1);
        player.setDynamicProperty("legendary_sword:trinket");
        let originWearingTrinketString=world.getDynamicProperty("legendary_sword:trinket_data");
        if(typeof originWearingTrinketString === 'undefined') return;
        const wearingTrinket = new Map(Object.entries(JSON.parse(originWearingTrinketString)));
        wearingTrinket.delete(player.name);
        world.setDynamicProperty("legendary_sword:trinket_data", JSON.stringify(Object.fromEntries(wearingTrinket)));
        player.onScreenDisplay.setActionBar({rawtext:[{translate:"ls.text.trinket_removed"}]});
        break;
      case 1:
        showMenuIndex(player);
        break;
    }
  })
}