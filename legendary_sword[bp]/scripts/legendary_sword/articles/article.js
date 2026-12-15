import { ActionFormData } from "@minecraft/server-ui";
import { ArticleData } from "./article_data.js";
import { showMenuIndex } from "../ui.js";

export function articleIndex(player){
  let articleIndexPage=new ActionFormData();
  articleIndexPage.title("%ls.text.articlesTitle");
  articleIndexPage.button("%ls.text.return_to_menu");
  const length=ArticleData.length;
  let unlocked_article=[];
  for(let i=0;i<length;i++){
    let articleId=ArticleData[i].article_id;
    if (player.hasTag(`ls:unlocked_article.${articleId}`)){
      unlocked_article.push(articleId);
      articleIndexPage.button(`%ls.text.article.${articleId}.title`)
    } 
  }
  if(unlocked_article.length==0) articleIndexPage.body("%ls.text.no_articles")
  else articleIndexPage.body("%ls.text.articles");
  articleIndexPage.show(player).then((response)=>{
    if(response.canceled) return;
    if (response.selection==0) showMenuIndex(player)
    else{
      let articleId=unlocked_article[response.selection-1]-1;
      let article=ArticleData[articleId];
      showArticle(player,article);
    }
  })
}

export function showArticle(player,article){
  let ArticlePage=new ActionFormData();
  ArticlePage.title(`%ls.text.article.${article.article_id}.title`);
  let articleBody={
    rawtext:[]
  }
  for(let i=1;i<=article.length;i++){
    articleBody.rawtext.push({translate:`%ls.text.article.${article.article_id}.${i}`},{text: "\n"})
  }
  ArticlePage.body(articleBody);
  ArticlePage.button("%ls.text.return_to_menu");
  ArticlePage.show(player).then((response)=>{
    if(response.canceled) return;
    showMenuIndex(player);
  })
}