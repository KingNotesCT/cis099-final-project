document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());

  // The game is a local single-player branching RPG demo inspired by MMO systems.
  const STORAGE_KEY = "ashenRealmsSave_v1";
  const scenes = {
    gate: {chapter:"Chapter I · The Broken Road",location:"Ashen Vale",threat:"Low danger",title:"A Crown in Ashes",kicker:"PROLOGUE · THE FIRST SPARK",image:"realm",
      text:"The bells of Greyhaven ring at midnight. Beyond the city walls, a column of blue fire climbs into the clouds—the sign spoken of in the last prophecy. A wounded courier presses a black iron shard into your palm. “Find the other fragments,” she whispers. “Before the Hollow King wakes.”",
      choices:[
        {title:"Ride for Greyhaven",desc:"Seek the Dawn Guard and offer your aid.",next:"dawn",xp:20,gold:10,renown:2,log:"You sought the protection of the Dawn Guard."},
        {title:"Follow the whispering road",desc:"Trust the strange lights leading into the Whisperwood.",next:"woods",xp:25,item:"Moonleaf Charm",renown:1,log:"You followed the lights into the Whisperwood."},
        {title:"Study the shard",desc:"Use your class knowledge to uncover its secret.",next:"shard",xp:30,item:"Crown Shard",gold:5,log:"You learned the shard is one piece of the Ember Crown.",classOnly:"Arcanist"}
      ]},
    dawn:{chapter:"Chapter I · Oaths & Embers",location:"Greyhaven Outpost",threat:"Political danger",title:"The Last Banner",kicker:"THE DAWN GUARD",text:"Captain Elira stands before a torn banner. Refugees crowd the courtyard while scouts report that a band of ash-wolves has blocked the northern pass. Elira offers you a place among the Guard—but the quartermaster warns that the refugees will be left unprotected if the soldiers march.",
      choices:[
        {title:"Defend the refugees",desc:"Stay behind and hold the outpost.",next:"refugees",xp:35,renown:4,item:"Guard's Token",log:"You protected the refugees and earned the Guard's respect."},
        {title:"Lead the patrol",desc:"Take the fight to the ash-wolves.",next:"wolves",xp:45,gold:20,health:-15,renown:2,log:"You led the patrol through the northern pass."},
        {title:"Negotiate with the scouts",desc:"Find out why the wolves are gathering.",next:"scouttruth",xp:30,log:"You chose diplomacy over a quick battle."}
      ]},
    woods:{chapter:"Chapter I · The Living Maze",location:"Whisperwood",threat:"Unknown magic",title:"Where the Trees Remember",kicker:"THE WHISPERWOOD",image:"forest",text:"The forest closes behind you. Pale motes drift between ancient trunks, and a voice speaks from the roots: “The crown was not broken. It was hidden.” A Thornbound sentinel steps from the mist and asks what you seek.",
      choices:[
        {title:"Ask the sentinel for guidance",desc:"Offer respect to the guardians of the wood.",next:"thorn",xp:35,renown:4,item:"Thornbound Sigil",log:"The Thornbound agreed to guide you."},
        {title:"Search for the old shrine",desc:"Follow the lights deeper into the forest.",next:"shrine",xp:45,item:"Moonleaf Charm",gold:5,log:"You discovered a forgotten shrine."},
        {title:"Track the voice",desc:"Use your instincts to find its source.",next:"rootvoice",xp:40,health:-8,log:"You tracked the voice to an ancient root chamber.",classOnly:"Ranger"}
      ]},
    shard:{chapter:"Chapter I · The First Revelation",location:"The Shard Chamber",threat:"Arcane anomaly",title:"A Memory in Glass",kicker:"THE CROWN'S SECRET",image:"castle",text:"The shard burns cold against your palm. A vision unfolds: five rulers kneel before a crown of living fire, then turn their blades upon one another. A sixth figure watches from behind the throne—faceless, patient, and impossibly old.",
      choices:[
        {title:"Preserve the memory",desc:"Record the vision before it fades.",next:"archive",xp:40,item:"Memory Rune",renown:2,log:"You preserved an echo of the crown's past."},
        {title:"Absorb the shard's power",desc:"Risk the magic and bind it to yourself.",next:"power",xp:55,health:-20,gold:15,log:"You absorbed a dangerous fragment of crown-magic."},
        {title:"Seek the Starfall Spires",desc:"The vision points toward the sky ruins.",next:"spire",xp:35,log:"You set your course for the Starfall Spires."}
      ]},
    refugees:{chapter:"Chapter II · The Price of Mercy",location:"Greyhaven",threat:"Rising tension",title:"A Debt of Hope",kicker:"THE PEOPLE REMEMBER",text:"The refugees survive the night. Among them is a child carrying a map drawn in silver ink. It shows a hidden road to the old royal observatory. Captain Elira offers you a commander's seal, while a Thornbound traveler warns that the observatory was built over something that should remain asleep.",
      choices:[
        {title:"Accept the commander's seal",desc:"Commit to the Dawn Guard's cause.",next:"council",xp:50,renown:5,item:"Commander's Seal",log:"You accepted the Dawn Guard's trust."},
        {title:"Give the map to the Thornbound",desc:"Let the forest guardians decide its fate.",next:"thorn",xp:45,renown:3,log:"You entrusted the map to the Thornbound."},
        {title:"Keep the map secret",desc:"Follow the route alone.",next:"observatory",xp:55,gold:15,log:"You kept the silver map and slipped away."}
      ]},
    wolves:{chapter:"Chapter II · The Northern Pass",location:"Frostfang Pass",threat:"Combat encounter",title:"Fangs in the Snow",kicker:"A TEST OF STEEL",image:"forest",text:"Ash-wolves circle the patrol. Their eyes burn with the same blue flame as the sky. The largest beast wears a collar stamped with the royal crest. This is no natural pack. You must decide how to face them.",
      choices:[
        {title:"Stand and fight",desc:"Meet the pack head-on.",next:"wolfvictory",xp:60,health:-25,gold:25,item:"Ash Wolf Fang",log:"You drove the ash-wolves from the pass."},
        {title:"Use the terrain",desc:"Lure them beneath a falling ice shelf.",next:"wolftrap",xp:55,health:-8,item:"Frostglass",log:"You used the mountain to outwit the pack."},
        {title:"Attempt to calm the alpha",desc:"Reach for the magic beneath its rage.",next:"wolfspirit",xp:65,health:-12,renown:3,log:"You discovered the wolves were bound by a curse."}
      ]},
    scouttruth:{chapter:"Chapter II · The Hidden Enemy",location:"The Northern Watch",threat:"Mystery",title:"The Scouts' Warning",kicker:"A QUIETER KIND OF COURAGE",text:"The scouts reveal that the wolves are fleeing something deeper in the mountains. Their tracks lead away from the valley, not toward it. A wounded scout carries a broken royal medallion and a warning: the Hollow King's servants are already among the living.",
      choices:[
        {title:"Warn the city council",desc:"Bring the evidence to Greyhaven.",next:"council",xp:55,renown:3,log:"You brought the warning to the city council."},
        {title:"Follow the tracks",desc:"Discover what frightened the wolves.",next:"wolfspirit",xp:50,log:"You followed the tracks into the high pass."},
        {title:"Search the medallion",desc:"Uncover its hidden inscription.",next:"archive",xp:60,item:"Royal Cipher",log:"You decoded a hidden royal message."}
      ]},
    thorn:{chapter:"Chapter II · The Green Accord",location:"Thornbound Grove",threat:"Sacred trial",title:"The Rootbound Oath",kicker:"ALLIANCE OF THE WILD",image:"forest",text:"The Thornbound elder offers an alliance, but only if you swear that the crown will never again rule the living world. Beneath the grove, roots twist around a sealed door. The elder says the door opens only for someone who understands that power is not the same as worth.",
      choices:[
        {title:"Swear the oath",desc:"Promise to protect the balance of the realm.",next:"greenaccord",xp:65,renown:6,item:"Thornbound Sigil",log:"You swore the Rootbound Oath."},
        {title:"Ask what lies beneath",desc:"Demand the truth before pledging yourself.",next:"rootsecret",xp:55,item:"Root Key",log:"The elder revealed the grove's buried secret."},
        {title:"Refuse the bargain",desc:"Keep your freedom and take the hidden path.",next:"observatory",xp:45,gold:20,log:"You left the grove without an oath."}
      ]},
    shrine:{chapter:"Chapter II · The Forgotten Shrine",location:"Moonwell Shrine",threat:"Ancient magic",title:"The Well of Names",kicker:"A SHRINE BENEATH THE BOUGHS",image:"forest",text:"A moonlit pool reflects a sky full of unfamiliar stars. Names appear on its surface—kings, rebels, and one name that has not yet been spoken: yours. A stone guardian asks whether the future should be chosen, or allowed to grow.",
      choices:[
        {title:"Ask to see the future",desc:"Gain knowledge at a personal cost.",next:"fatevision",xp:65,health:-10,item:"Moonwell Tear",log:"You glimpsed a possible future."},
        {title:"Break the mirror pool",desc:"Refuse to let fate bind you.",next:"wildfreedom",xp:60,renown:4,log:"You shattered the pool and freed its trapped spirits."},
        {title:"Leave an offering",desc:"Honor the shrine and its keepers.",next:"greenaccord",xp:45,gold:-5,renown:3,log:"You honored the shrine with an offering."}
      ]},
    rootvoice:{chapter:"Chapter II · Beneath the Roots",location:"Heartroot Cavern",threat:"Whispering presence",title:"The Voice Below",kicker:"THE FOREST'S MEMORY",image:"forest",text:"The voice belongs to a spirit older than the kingdoms. It remembers the crown as a prison built to contain the Hollow King. The spirit offers to show you the way to the prison—but warns that freeing the realm may require destroying the crown forever.",
      choices:[
        {title:"Accept the spirit's guidance",desc:"Trust the old memory of the forest.",next:"rootsecret",xp:65,item:"Heartroot Seed",renown:3,log:"The forest spirit gave you a Heartroot Seed."},
        {title:"Ask for a weapon",desc:"Demand power to face the Hollow King.",next:"power",xp:55,item:"Rootblade",log:"The spirit shaped a blade from living wood."},
        {title:"Return to the surface",desc:"You need allies before deciding.",next:"council",xp:40,log:"You returned to seek allies."}
      ]},
    archive:{chapter:"Chapter II · The Lost Record",location:"Royal Archive",threat:"Forbidden knowledge",title:"The Chronicle of Five",kicker:"TRUTH IN THE DUST",image:"castle",text:"The archive reveals the truth: the Ember Crown was forged by five rulers to bind an entity called the Hollow King. When the rulers fought over its power, the binding shattered. The fragments are keys—and each key can either strengthen the prison or open it.",
      choices:[
        {title:"Seek the Arcanum",desc:"The mages may know how to restore the binding.",next:"arcanum",xp:65,renown:3,item:"Archive Seal",log:"You found the Veiled Arcanum's hidden address."},
        {title:"Destroy the records",desc:"No one should be tempted by this power.",next:"wildfreedom",xp:50,renown:2,log:"You destroyed the dangerous royal records."},
        {title:"Copy the ritual",desc:"Keep the knowledge for yourself.",next:"observatory",xp:60,item:"Binding Formula",log:"You copied the ancient binding formula."}
      ]},
    power:{chapter:"Chapter II · The Price of Power",location:"The Ember Scar",threat:"Corruption",title:"Fire Beneath the Skin",kicker:"A DANGEROUS GIFT",image:"castle",text:"The shard's fire races through your veins. You can hear every heartbeat in the valley—and one enormous silence beneath it. The power answers your thoughts, but something else is listening. Will you master it, or seek someone who can remove it?",
      choices:[
        {title:"Master the flame",desc:"Accept the risk and command the power.",next:"crownpath",xp:70,renown:-2,item:"Ember Brand",log:"You embraced the Ember Brand."},
        {title:"Seek the Arcanum",desc:"Find a way to control the magic.",next:"arcanum",xp:55,log:"You sought the mages' help."},
        {title:"Give the power away",desc:"Entrust the shard to someone wiser.",next:"greenaccord",xp:60,renown:5,log:"You gave up power to protect others."}
      ]},
    spire:{chapter:"Chapter II · The Sky Ruins",location:"Starfall Spires",threat:"Arcane hazards",title:"The City Above Clouds",kicker:"A KINGDOM IN THE SKY",image:"castle",text:"Floating towers drift above a sea of cloud. The Starfall scholars have preserved a second crown fragment, but their leader will surrender it only if you retrieve a living star from the observatory's heart.",
      choices:[
        {title:"Accept the trial",desc:"Prove your worth to the scholars.",next:"observatory",xp:60,renown:2,log:"You accepted the Starfall trial."},
        {title:"Challenge the scholars",desc:"Demand the fragment by right of survival.",next:"spireduel",xp:65,health:-18,gold:20,log:"You challenged the Starfall scholars."},
        {title:"Offer a trade",desc:"Exchange your discoveries for their trust.",next:"arcanum",xp:50,item:"Starfall Token",log:"You opened a diplomatic path with the scholars."}
      ]},
    council:{chapter:"Chapter III · The Fractured Alliance",location:"Greyhaven Council Hall",threat:"Political intrigue",title:"A Table of Enemies",kicker:"THE KINGDOMS MUST CHOOSE",text:"The Dawn Guard, Thornbound, and Veiled Arcanum gather beneath a cracked dome. Each faction demands leadership. The Guard wants the crown restored, the Thornbound want it destroyed, and the Arcanum wants it studied. All three look to you.",
      choices:[
        {title:"Unite the factions",desc:"Offer a shared council and common purpose.",next:"alliance",xp:80,renown:8,gold:30,log:"You forged a fragile alliance between the factions."},
        {title:"Back the Dawn Guard",desc:"Restore order through strength and law.",next:"crownpath",xp:70,renown:5,item:"Dawn Banner",log:"You backed the Dawn Guard's claim."},
        {title:"Reject the council",desc:"Seek the truth without their politics.",next:"observatory",xp:65,log:"You left the council to follow your own path."}
      ]},
    observatory:{chapter:"Chapter III · The Royal Observatory",location:"The Sunken Observatory",threat:"Ancient guardian",title:"The Door Beneath the Stars",kicker:"THE LAST MAP",image:"castle",text:"Beneath a ruined observatory, a star map reveals the Hollow King's prison. Three seals guard the entrance: one of courage, one of wisdom, and one of mercy. The map shows a hidden fourth seal—one that can only be opened by a hero who has gathered the realm's trust.",
      choices:[
        {title:"Open the seal by force",desc:"Break the ancient mechanism.",next:"finalgate",xp:75,health:-20,gold:25,log:"You forced open the observatory seal."},
        {title:"Solve the star puzzle",desc:"Use knowledge and patience.",next:"finalgate",xp:85,item:"Star Compass",log:"You solved the star map and claimed the compass.",classOnly:"Arcanist"},
        {title:"Call upon the forest",desc:"Ask the old roots to open the way.",next:"finalgate",xp:80,item:"Root Key",renown:4,log:"The forest opened a hidden passage.",classOnly:"Ranger"}
      ]},
    rootsecret:{chapter:"Chapter III · The Buried Truth",location:"The Root Cathedral",threat:"Spiritual trial",title:"The Heart of the First Tree",kicker:"THE WORLD'S OLDEST MEMORY",image:"forest",text:"The roots part to reveal a cathedral grown from a single living tree. Here you learn the Hollow King was once the guardian of endings: the force that allowed old things to pass away. The crown trapped him, and the world has been unable to heal ever since.",
      choices:[
        {title:"Free the guardian",desc:"Prepare to break the crown's prison.",next:"wildfreedom",xp:85,renown:7,item:"Heartroot Seed",log:"You chose to free the guardian of endings."},
        {title:"Restore the prison",desc:"Protect the world from the unknown.",next:"finalgate",xp:75,item:"Root Key",log:"You chose to preserve the old binding."},
        {title:"Claim the roots' power",desc:"Take the ancient force for yourself.",next:"crownpath",xp:80,health:-15,item:"Worldroot Crown",log:"You claimed the power of the First Tree."}
      ]},
    arcanum:{chapter:"Chapter III · The Veiled Arcanum",location:"The Glass Library",threat:"Arcane secrets",title:"The Price of Knowing",kicker:"THE MAGES' BARGAIN",image:"castle",text:"The Arcanum's Grand Magister reveals that the crown can be reforged—but only by sacrificing one of the five fragments. A different ritual could free the Hollow King and restore the natural cycle of endings. The mages ask you to choose which truth the world can bear.",
      choices:[
        {title:"Reforge the crown",desc:"Restore the prison and the old order.",next:"finalgate",xp:80,item:"Arcanum Seal",renown:2,log:"You learned the ritual to reforge the crown."},
        {title:"Free the Hollow King",desc:"End the cycle of control and fear.",next:"wildfreedom",xp:85,renown:5,log:"You chose liberation over the old order."},
        {title:"Keep the power",desc:"Use the ritual to claim the crown yourself.",next:"crownpath",xp:90,item:"Mage's Signet",log:"You planned to claim the crown's power."}
      ]},
    alliance:{chapter:"Chapter III · A United Realm",location:"The Alliance Camp",threat:"The final march",title:"Banners Beneath One Sky",kicker:"THE ALLIANCE ANSWERS",text:"For the first time in a generation, the three factions march beneath one banner. Their scouts have found a path to the prison. Yet the alliance is fragile: one faction must lead the final approach, and the choice will determine what happens after the battle.",
      choices:[
        {title:"Let the people decide",desc:"Trust the alliance to choose its own future.",next:"finalgate",xp:90,renown:8,gold:40,log:"You trusted the alliance and its people."},
        {title:"Take command yourself",desc:"Accept responsibility for the final march.",next:"crownpath",xp:85,renown:3,item:"Alliance Banner",log:"You accepted command of the united army."},
        {title:"Send the factions home",desc:"The final choice must be made alone.",next:"wildfreedom",xp:75,renown:4,log:"You dismissed the armies to spare them the final danger."}
      ]},
    wolfvictory:{chapter:"Chapter III · The Wolf's Secret",location:"Frostfang Pass",threat:"A cursed truth",title:"The Collar of Kings",kicker:"THE BEASTS WERE BOUND",text:"The ash-wolves flee, leaving their enchanted collar behind. Its inscription names the royal bloodline as the source of their curse. A small silver key is hidden in the clasp, marked with the symbol of the observatory.",
      choices:[
        {title:"Carry the key to the observatory",desc:"The answer may lie beneath the old stars.",next:"observatory",xp:80,item:"Silver Observatory Key",log:"You recovered the observatory key."},
        {title:"Free the remaining wolves",desc:"Break the curse before moving on.",next:"wildfreedom",xp:85,renown:6,log:"You freed the remaining wolves from their curse."}
      ]},
    wolftrap:{chapter:"Chapter III · The Frozen Pass",location:"Frostfang Pass",threat:"The mountain stirs",title:"Ice and Echoes",kicker:"A NARROW ESCAPE",text:"The ice shelf collapses, sealing the pass behind you. Beneath the snow, you find a stone stair descending into the mountain. The air smells of smoke and old iron.",
      choices:[
        {title:"Descend into the mountain",desc:"Search for the source of the blue fire.",next:"finalgate",xp:80,item:"Frostglass",log:"You found a hidden stair to the prison."},
        {title:"Return to Greyhaven",desc:"Bring the warning to the Guard.",next:"council",xp:65,renown:3,log:"You returned with news of the mountain."}
      ]},
    wolfspirit:{chapter:"Chapter III · The Bound Pack",location:"The Spirit Den",threat:"Cursed guardian",title:"A Beast's Memory",kicker:"THE CURSE IS A CHAIN",text:"The alpha's spirit shows you a vision of the Hollow King's first prison. The wolves were its guardians, transformed into monsters when the crown shattered. You can break the curse—but the prison will weaken.",
      choices:[
        {title:"Break the curse",desc:"Free the wolves and weaken the old prison.",next:"wildfreedom",xp:90,renown:7,item:"Spirit Fang",log:"You broke the curse and freed the pack."},
        {title:"Renew their duty",desc:"Ask the wolves to guard the prison again.",next:"finalgate",xp:80,item:"Alpha's Oath",log:"The wolves accepted a new oath."}
      ]},
    greenaccord:{chapter:"Chapter III · The Living Alliance",location:"Thornbound Grove",threat:"Ancient promise",title:"The Green Accord",kicker:"A DIFFERENT KIND OF POWER",text:"The Thornbound place a living seed in your hands. It holds the memory of the world before kings. If planted at the prison, it may transform the crown rather than restore or destroy it.",
      choices:[
        {title:"Carry the seed to the prison",desc:"Let the world decide what grows.",next:"finalgate",xp:85,item:"Heartroot Seed",renown:5,log:"You carried the Heartroot Seed toward the prison."},
        {title:"Plant it in the grove",desc:"Restore the forest first, whatever comes next.",next:"wildfreedom",xp:90,renown:8,log:"You planted the seed and restored the grove."}
      ]},
    fatevision:{chapter:"Chapter III · The Future Unwritten",location:"Moonwell Shrine",threat:"Fate's price",title:"The Vision of Ash",kicker:"A POSSIBLE ENDING",text:"You see three futures: a crown above a throne, a forest growing through the palace, and a dawn with no king at all. In every vision, the final choice belongs to you. The pool gives you a star-shaped key.",
      choices:[
        {title:"Seek the throne",desc:"The crown may yet be restored.",next:"crownpath",xp:80,item:"Star Key",log:"You chose the path toward the throne."},
        {title:"Seek the wild future",desc:"Let the forest reclaim the old world.",next:"wildfreedom",xp:80,renown:6,log:"You chose the future of the wild."},
        {title:"Seek a third way",desc:"Unite the realm before the final choice.",next:"alliance",xp:75,renown:4,log:"You sought a future beyond the two visions."}
      ]},
    wildfreedom:{chapter:"Chapter IV · The Unbinding",location:"The Hollow Gate",threat:"World-changing magic",title:"Let the Old World End",kicker:"THE PATH OF FREEDOM",image:"forest",text:"The prison opens like a flower of black glass. The Hollow King is not a monster, but a vast and weary presence. He asks only to finish what was begun: to let the old magic fade so the world can change. Your allies wait beyond the gate.",
      choices:[
        {title:"Free the Hollow King",desc:"End the crown's control forever.",ending:"freedom",xp:100,renown:10,log:"You freed the Hollow King and ended the old binding."},
        {title:"Transform the prison",desc:"Use the Heartroot Seed to create a living balance.",ending:"verdant",xp:110,item:"Living Crown",renown:8,log:"You transformed the prison into a living covenant.",requiresItem:"Heartroot Seed"},
        {title:"Seal the gate again",desc:"The world is not ready for this change.",next:"finalgate",xp:60,log:"You delayed the final choice."}
      ]},
    crownpath:{chapter:"Chapter IV · The Crown's Claim",location:"The Ember Throne",threat:"Corrupting power",title:"The Right to Rule",kicker:"THE PATH OF DOMINION",image:"castle",text:"The Ember Crown waits above a throne of black stone. It offers you the power to end every war, silence every rival, and make the kingdoms whole. But the crown's voice sounds like your own—and every promise has a shadow.",
      choices:[
        {title:"Take the crown",desc:"Rule the united kingdoms by your own will.",ending:"sovereign",xp:110,gold:100,renown:-3,log:"You claimed the Ember Crown and became sovereign."},
        {title:"Destroy the crown",desc:"No one should possess this power.",ending:"shattered",xp:100,renown:7,log:"You shattered the crown and ended its claim."},
        {title:"Offer it to the alliance",desc:"Share power and risk the uncertainty.",ending:"alliance",xp:110,renown:10,log:"You entrusted the crown's future to the alliance."}
      ]},
    finalgate:{chapter:"Chapter IV · The Final Choice",location:"The Hollow Gate",threat:"The fate of the realm",title:"The Shattered Crown",kicker:"THE LAST DECISION",image:"castle",text:"All paths converge beneath the ruined citadel. The crown fragments hover above the Hollow Gate. Behind you stand the allies you earned; before you waits the force the old kings feared. The realm will remember this choice.",
      choices:[
        {title:"Restore the Ember Crown",desc:"Rebuild the prison and preserve the old order.",ending:"guardian",xp:120,renown:2,log:"You restored the Ember Crown and became its guardian."},
        {title:"Break the crown forever",desc:"Free the world from the cycle of kings.",ending:"shattered",xp:120,renown:8,log:"You broke the crown and freed the kingdoms."},
        {title:"Forge a living covenant",desc:"Use nature and magic to create a new balance.",ending:"verdant",xp:130,renown:10,log:"You forged a living covenant between the realms."},
        {title:"Claim the throne",desc:"Take the power and shape the future yourself.",ending:"sovereign",xp:130,gold:100,log:"You claimed the throne for yourself."}
      ]}
  };
  const endings = {
    freedom:{title:"The Age of Unbound Stars",text:"The Hollow King passes beyond the world, and the old magic fades like embers at dawn. The kingdoms must learn to live without the crown. For the first time in centuries, the future belongs to everyone.",summary:"ENDING: LIBERATION · The old order ends."},
    verdant:{title:"The Living Crown",text:"The Heartroot Seed blooms through the prison, weaving the crown into a living covenant. No ruler can command it. The forest, the cities, and the wild magic begin to heal together.",summary:"ENDING: RENEWAL · Balance takes root."},
    sovereign:{title:"The Last Sovereign",text:"You take the Ember Crown. The wars end, the banners unite, and every road leads to your throne. Yet in the quiet between victories, you hear a voice beneath the crown asking when it will be free.",summary:"ENDING: DOMINION · Power has a price."},
    shattered:{title:"A World Without Crowns",text:"The crown breaks into harmless sparks. The Hollow Gate closes, not as a prison but as a memory. The kingdoms must choose their own leaders, and no ancient relic can choose for them.",summary:"ENDING: THE SHATTERING · Freedom through sacrifice."},
    guardian:{title:"Keeper of the Ember",text:"You restore the binding and take an oath to guard it. The Hollow King sleeps once more, and the realm knows peace—but you understand the prison must never again become a throne.",summary:"ENDING: THE GUARDIAN · Peace preserved, vigilance required."},
    alliance:{title:"The Concord of Five",text:"The factions share the crown's fragments and create a council that no single ruler can control. It is imperfect, loud, and fragile—but it belongs to the people who will live with its choices.",summary:"ENDING: THE COMMON REALM · A future built together."}
  };
  let state = null;
  const $ = id => document.getElementById(id);
  function freshState(){return {name:"Aerin",className:"Warden",level:1,xp:0,gold:0,renown:0,health:125,maxHealth:125,scene:"gate",inventory:[],quests:[],journal:[],history:[],selectedClass:"Warden"};}
  function notify(msg){const n=document.createElement("div");n.className="toast";n.textContent=msg;document.body.append(n);setTimeout(()=>n.remove(),2400);}
  function addLog(msg){state.journal.unshift(msg);state.journal=state.journal.slice(0,12);state.quests.push(msg);state.quests=state.quests.slice(-6);}
  function addItem(item){if(item&&!state.inventory.includes(item)){state.inventory.push(item);}}
  function award(choice){
    state.xp+=choice.xp||0;state.gold=Math.max(0,state.gold+(choice.gold||0));state.renown=Math.max(0,state.renown+(choice.renown||0));
    if(choice.health){state.health=Math.max(1,Math.min(state.maxHealth,state.health+choice.health));}
    addItem(choice.item);if(choice.log)addLog(choice.log);
    while(state.xp>=state.level*100){state.xp-=state.level*100;state.level+=1;state.maxHealth+=10;state.health=Math.min(state.maxHealth,state.health+20);notify(`Level up! You reached level ${state.level}.`);}
  }
  function startGame(className,name){
    const base=freshState();base.name=(name||"Wanderer").trim().slice(0,18)||"Wanderer";base.className=className;
    base.maxHealth=className==="Warden"?125:className==="Arcanist"?90:105;base.health=base.maxHealth;
    state=base;state.journal.push(`Your journey began as a ${className}.`);$("character-creation").hidden=true;$("story-view").hidden=false;$("ending-view").hidden=true;render();
  }
  function render(){
    if(!state)return;
    $("player-name").textContent=state.name;$("player-class").textContent=state.className;$("player-avatar").textContent=state.className==="Warden"?"🛡":state.className==="Arcanist"?"🔮":"🏹";
    $("health-label").textContent=`${state.health} / ${state.maxHealth}`;$("health-bar").style.width=`${state.health/state.maxHealth*100}%`;
    $("xp-label").textContent=`${state.xp} / ${state.level*100} XP`;$("xp-bar").style.width=`${state.xp/(state.level*100)*100}%`;
    $("level-stat").textContent=state.level;$("gold-stat").textContent=state.gold;$("renown-stat").textContent=state.renown;
    $("inventory").innerHTML=state.inventory.length?state.inventory.map(item=>`<div class="item">◈ ${escapeHTML(item)}</div>`).join(""):'<div class="item empty">No relics yet</div>';
    $("quest-list").innerHTML=state.quests.length?state.quests.slice().reverse().map(q=>`<li>✦ ${escapeHTML(q)}</li>`).join(""):'<li>Your legend is waiting to be written.</li>';
    const scene=scenes[state.scene];if(!scene){return;}
    $("scene-title").textContent=scene.title;$("scene-kicker").textContent=scene.kicker;$("scene-location").textContent=scene.location;$("scene-chapter").textContent=scene.chapter;$("scene-threat").textContent=scene.threat;
    const banner=$("scene-banner");banner.style.backgroundImage=`linear-gradient(90deg,#08111de8,#08111d55),url('images/${scene.image==="forest"?"image2.jpg":scene.image==="castle"?"image3.jpg":"image1.jpg"}')`;
    $("scene-text").textContent=scene.text;
    $("choice-list").innerHTML="";
    scene.choices.forEach((choice,index)=>{
      if(choice.classOnly&&choice.classOnly!==state.className)return;
      if(choice.requiresItem&&!state.inventory.includes(choice.requiresItem))return;
      const btn=document.createElement("button");btn.className="choice";btn.type="button";
      const strong=document.createElement("strong");strong.textContent=`${index+1}. ${choice.title}`;
      const small=document.createElement("small");small.textContent=choice.desc;
      btn.append(strong,small);btn.addEventListener("click",()=>choose(choice));$("choice-list").append(btn);
    });
    $("journal-entries").innerHTML=state.journal.map(line=>`<p>✧ ${escapeHTML(line)}</p>`).join("");
  }
  function escapeHTML(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
  function choose(choice){
    award(choice);state.history.push({scene:state.scene,choice:choice.title});
    if(choice.ending){finish(choice.ending);return;}
    state.scene=choice.next;render();save(false);
  }
  function finish(key){
    const ending=endings[key];$("story-view").hidden=true;$("ending-view").hidden=false;
    $("ending-title").textContent=ending.title;$("ending-text").textContent=ending.text;
    $("ending-summary").textContent=`${ending.summary} · ${state.name}, Level ${state.level} ${state.className}`;
    save(false);notify("Your legend has reached an ending.");
  }
  function save(show=true){if(!state){if(show)notify("Create a character first.");return;}localStorage.setItem(STORAGE_KEY,JSON.stringify(state));if(show)notify("Chronicle saved in this browser.");}
  function load(){try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return false;const data=JSON.parse(raw);if(!data||!data.scene||!scenes[data.scene])return false;state=data;$("character-creation").hidden=true;$("story-view").hidden=false;$("ending-view").hidden=true;render();notify("Saved chronicle restored.");return true;}catch(e){return false;}}
  document.querySelectorAll("[data-class]").forEach(btn=>btn.addEventListener("click",()=>{
    document.querySelectorAll("[data-class]").forEach(b=>b.style.borderColor="#3a4c63");btn.style.borderColor="var(--gold)";if($("hero-name"))$("hero-name").dataset.class=btn.dataset.class;
  }));
  $("begin-game")?.addEventListener("click",()=>startGame($("hero-name").dataset.class||"Warden",$("hero-name").value));
  $("save-game")?.addEventListener("click",()=>save(true));
  $("reset-game")?.addEventListener("click",()=>{if(confirm("Begin a new chronicle? Your current saved game will be replaced.")){localStorage.removeItem(STORAGE_KEY);state=null;$("character-creation").hidden=false;$("story-view").hidden=true;$("ending-view").hidden=true;notify("A new chronicle awaits.");}});
  $("new-journey")?.addEventListener("click",()=>{localStorage.removeItem(STORAGE_KEY);state=null;$("character-creation").hidden=false;$("story-view").hidden=true;$("ending-view").hidden=true;window.scrollTo({top:$("adventure").offsetTop-80,behavior:"smooth"});});
  $("journal-toggle")?.addEventListener("click",()=>{$("journal").hidden=!$("journal").hidden;});
  $("restart-chapter")?.addEventListener("click",()=>{if(confirm("Restart from the beginning? Your current progress will be lost.")){localStorage.removeItem(STORAGE_KEY);state=null;$("character-creation").hidden=false;$("story-view").hidden=true;}});
  if($("adventure")&&load()===false){$("character-creation").hidden=false;$("story-view").hidden=true;$("ending-view").hidden=true;}

  const guildForm=$("guild-form"),guildResult=$("guild-result");
  if(guildForm&&guildResult)guildForm.addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(guildForm);const name=String(fd.get("name")||"").trim();const role=String(fd.get("role")||"");if(!name||!role){guildResult.textContent="Please complete the required fields.";return;}guildResult.textContent=`The guild has received your message, ${name}. Your chosen role: ${role}. (This is a local demo; nothing was sent or stored.)`;guildForm.reset();});
});
