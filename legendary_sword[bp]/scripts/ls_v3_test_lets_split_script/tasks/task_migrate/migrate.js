import { giveAward, checkTasks } from "../task_api.js";
import { TaskData } from "../task_data.js";
import { ActionFormData, ActionFormResponse, MessageFormData, MessageFormResponse, ModalFormData, ModalFormResponse } from "@minecraft/server-ui";
import { hy2Tasks, hy3Tasks } from "./migrate_data.js";

export function showImportTask(player){
  let importTaskPage=new ModalFormData();
  const sourceList=["%ls.text.importHy3","%ls.text.importHy2"];
  const source=new Map();
  source.set(0,hy3Tasks);
  source.set(1,hy2Tasks);
  importTaskPage.title("%ls.text.importTask");
  importTaskPage.dropdown(
    "%ls.text.importTaskSource",
    sourceList,
    {tooltip: "%ls.text.importTaskLimitWarn"}
  );
  importTaskPage.toggle("%ls.text.importTaskAutoClaim", {
    defaultValue: true
  });
  importTaskPage.submitButton("%ls.text.submitImportTask")
  importTaskPage.show(player).then((response)=>{
    if(response.canceled) return;
    const [sourceId,autoClaim]=response.formValues;
    for (const task of source.get(sourceId)){
      if(player.hasTag(task.source)){
        let lsTask=TaskData[task.chapter].tasks[task.task];
        if(!player.hasTag(`ls:completed_task.${lsTask.task_id}`)){
          player.addTag(`ls:completed_task.${lsTask.task_id}`)
          if(autoClaim){
            giveAward(player,lsTask)
          }
        }
      }
    }
    player.sendMessage("%ls.text.finishImportTask")
  })
}