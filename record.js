'use strict';
const SPRIG_SCALE_FIELDS = Object.freeze({
  Q14:'ProductKnowledge', Q13:'ProductLiking',
  Q2:'DesireForExplorationItem1', Q3:'DesireForExplorationItem2', Q4:'DesireForExplorationItem3',
  Q5:'PerceivedChoiceDifficultyItem1', Q6:'PerceivedChoiceDifficultyItem2', Q7:'PerceivedChoiceDifficultyItem3',
  unselected_thoughts_v4:'ComparisonEngagementItem1', unselected_comparison_v4:'ComparisonEngagementItem2',
  fullness_1:'PreferenceForFullnessItem1', fullness_2:'PreferenceForFullnessItem2', fullness_3:'PreferenceForFullnessItem3',
  possessions_1:'DesireForPossessionsItem1', possessions_2:'DesireForPossessionsItem2', possessions_3:'DesireForPossessionsItem3',
  possessions_4:'DesireForPossessionsItem4', possessions_5:'DesireForPossessionsItem5',
  visual_crowding_v2:'PerceivedVisualCrowding', visual_pleasing_v2:'PerceivedVisualAesthetics', visual_blurry_v2:'PerceivedVisualBlur'
});
const SPRIG_PAGE_NAMES=['GeneralInstructions','TaskIntroduction','TaskTransition','ShoppingTask','Shopping','ExperienceIntroduction','DesireForExploration','PerceivedChoiceDifficulty','ComparisonEngagement','PreferenceForFullness','DesireForPossessions','VisualDesign','AboutYou','Complete'];
function sprigLinkContext(search) {
  const params=new URLSearchParams(search), raw=(params.get('source')||'preview').toLowerCase();
  if(!['preview','connect'].includes(raw))throw Error('Invalid source parameter. Please use the study link provided to you.');
  return {Source:raw==='connect'?'Connect':'Preview',ParticipantId:params.get('participantId')||'',AssignmentId:params.get('assignmentId')||'',ProjectId:params.get('projectId')||''};
}
function sprigNumber(value) { return value===undefined||value===null||String(value).trim()===''?null:Number(value); }
function sprigItemField(product) {return 'Item_'+product.name.replace(/[^a-zA-Z0-9]/g,'');}
function sprigRecord(state, products, now=new Date().toISOString()) {
  const a=state.answers, m=state.metadata, checkout=Boolean(state.purchasedAt);
  const row={
    ResponseId:state.responseId, Source:state.link.Source, ConnectId:a.connectId?.trim()||'',
    ParticipantId:state.link.ParticipantId||null, AssignmentId:state.link.AssignmentId||null, ProjectId:state.link.ProjectId||null,
    InstrumentVersion:SPRIG_SUPABASE.InstrumentVersion, Condition:state.condition==='compact'?'Compact':'Spacious',
    Finished:Boolean(state.completedAt), Progress:state.completedAt?100:Math.min(99,Math.round(state.page/13*100)),
    LastPage:state.completedAt?'Complete':SPRIG_PAGE_NAMES[state.page], StartDate:state.startedAt, EndDate:state.completedAt||null,
    LastSavedAt:now, DurationSeconds:Math.max(0,(Date.parse(state.completedAt||now)-Date.parse(state.startedAt))/1000),
    TimeZone:m.TimeZone, InstructionsStartedAt:state.instructionsStart?new Date(state.instructionsStart).toISOString():null,
    InstructionsConfirmedAt:state.instructionsConfirmedAt||null, ShoppingStartedAt:state.taskStart?new Date(state.taskStart).toISOString():null,
    CheckoutAt:state.purchasedAt||null, ...m,
    SprigUnderstood:Boolean(state.introExpanded), InvitationConfirmed:Boolean(a.invitationConfirmed),
    TaskSelectionConfirmed:a.taskInfo0===true, TaskCheckoutConfirmed:a.taskInfo1===true,
    TaskPreferencesConfirmed:a.taskInfo2===true, TaskNoteConfirmed:a.taskInfo3===true,
    ExperienceUnderstood:a.experienceUnderstood===true
  };
  for(const [id,name]of Object.entries(SPRIG_SCALE_FIELDS))row[name]=sprigNumber(a[id]);
  Object.assign(row,{Gender:sprigNumber(a.gender),Age:sprigNumber(a.age),MonthlyIncome:sprigNumber(a.income),Feedback:a.feedback||''});
  Object.assign(row,{
    ChosenQuantity:checkout?state.selected.length:null, SelectedSkus:checkout?[...state.selected]:null,
    PurchaseTotal:checkout?state.purchaseTotal:null, ProductOrder:[...state.order],
    ShoppingDurationSeconds:checkout?state.shoppingDurationSeconds:null,
    MaxScrollDepth:Number(state.MaxScrollDepth.toFixed(2)), DownScrollCount:state.DownScrollCount, UpScrollCount:state.UpScrollCount
  });
  for(const product of products)row[sprigItemField(product)]=checkout?(state.selected.includes(product.sku)?1:0):null;
  return row;
}
function sprigEvents(state) {return state.events.map((event,i)=>({EventOrder:i+1,ProductSku:event.sku,Action:event.selected?'Add':'Remove',ElapsedMilliseconds:Math.round(event.elapsedMs)}));}
