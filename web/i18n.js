// 言葉：日本語の文をそのまま鍵にして、[英語, フランス語(カナダ), スペイン語(中南米・米国)] を引く。
// {0} は値の入る場所。「A|B」は {0} が1つのとき|それ以外（フランス語は0と1が単数）
const Lang=(()=>{
const pick=()=>{const q=new URLSearchParams(location.search).get('lang');for(const l of[q,...(navigator.languages||[navigator.language])]){const k=(l||'').slice(0,2).toLowerCase();if(['ja','en','fr','es'].includes(k))return k}return'en'};
const lang=pick(),ix={en:0,fr:1,es:2}[lang],miss=new Set,NB='\u00a0';
const D={
'使い方':['How to','Guide','Guía'],
'使い方の案内':['Guided tour','Visite guidée','Recorrido guiado'],
'案内をやめる':['End tour','Quitter la visite','Salir del recorrido'],
'あとで':['Later','Plus tard','Más tarde'],
'ようこそ、夜の焚き火へ':['Welcome to your campfire','Bienvenue au coin du feu','Te damos la bienvenida a la fogata'],
'3分ほどで、ひと通り案内します。実際にさわりながら進みます。':['A tour of about 3 minutes. You’ll learn by doing.','Une visite d’environ 3 minutes. Vous apprenez en essayant.','Un recorrido de unos 3 minutos. Aprendes haciendo.'],
'はじめる':['Start','Commencer','Empezar'],
'薪を組みましょう':['Let’s stack some wood','Empilons du bois','Armemos la leña'],
'「おまかせ」を押すと、薪が組み上がります。':['Tap “Auto” and the wood stacks itself.','Touchez « Auto » et le bois s’empile tout seul.','Toca «Auto» y la leña se arma sola.'],
'薪は、指で動かせます':['You can move the logs','Vous pouvez déplacer les bûches','Puedes mover los leños'],
'1本つまんで、好きな場所へ動かしてみてください。':['Drag one log anywhere you like.','Glissez une bûche où vous voulez.','Arrastra un leño a donde quieras.'],
'とばす':['Skip','Passer','Omitir'],
'火をつけましょう':['Time to light it','Allumons le feu','Encendamos el fuego'],
'「火をつける」を押してください。':['Tap “Light it.”','Touchez « Allumer ».','Toca «Encender».'],
'小さな火が、つきました':['A small flame is lit','Une petite flamme est née','Ya hay una llama pequeña'],
'火を育てます。「くべる」を開いてください。':['Now help it grow. Open “Stoke.”','Faites-la grandir. Ouvrez « Attiser ».','Ayúdala a crecer. Abre «Avivar».'],
'息を吹いて、火を育てます':['Blow to feed the fire','Soufflez pour nourrir le feu','Sopla para avivar el fuego'],
'「息を吹く」を3回押してください。':['Tap “Blow” three times.','Touchez « Souffler » trois fois.','Toca «Soplar» tres veces.'],
'薪をくべてみましょう':['Add some wood','Ajoutez du bois','Echa un leño'],
'「杉」を押すと、火の上に落ちます。火が弱まったら、こうして足します。':['Tap “Cedar” to drop a log on. Do this whenever the fire gets low.','Touchez « Cèdre » pour poser une bûche. Faites-le quand le feu baisse.','Toca «Cedro» para echar un leño. Hazlo cuando baje el fuego.'],
'次は、薪割りです':['Next, chopping wood','Maintenant, fendons du bois','Ahora, a partir leña'],
'「割る」を開いてください。':['Open “Chop.”','Ouvrez « Fendre ».','Abre «Partir».'],
'斧を、振り下ろします':['Swing the axe','Maniez la hache','Usa el hacha'],
'ひび割れの真上が、ねらい目です。外しても大丈夫です。':['Aim right above the crack. It’s fine to miss.','Visez juste au-dessus de la fente. Rater n’est pas grave.','Apunta justo sobre la grieta. No pasa nada si fallas.'],
'いよいよ、愚痴を燃やします':['Now, burn a grumble','Place à la râlerie','Ahora, a quemar una queja'],
'「燃やす」を開いてください。':['Open “Burn.”','Ouvrez « Brûler ».','Abre «Quemar».'],
'今日の愚痴を、ひとこと':['One grumble from today','Une râlerie du jour','Una queja de hoy'],
'書いたら「燃やす」を押します。書いた文は、どこにも残りません。':['Write it, then tap “Burn.” Your words aren’t saved anywhere.','Écrivez-la, puis touchez « Brûler ». Le texte n’est gardé nulle part.','Escríbela y toca «Quemar». El texto no se guarda en ningún lado.'],
'例文を入れる':['Use an example','Mettre un exemple','Usar un ejemplo'],
'また洗い物がたまってる！':['The dishes again!','Encore la vaisselle!','¡Otra vez los platos!'],
'火が、代わりに怒ります':['The fire gets angry for you','Le feu se fâche pour vous','El fuego se enoja por ti'],
'灰になると、火はゆっくり静まります。そのまま眺めていてください。':['Once it turns to ash, the fire slowly settles. Just watch.','Une fois en cendres, le feu s’apaise lentement. Regardez simplement.','Cuando sea ceniza, el fuego se calmará poco a poco. Solo mira.'],
'マシュマロを焼きましょう':['Roast a marshmallow','Grillons une guimauve','Asemos un malvavisco'],
'火が静まると、1日1つもらえます。「マシュマロを焼く」を押してください。':['You get one a day when the fire settles. Tap “Roast marshmallow”.','Vous en recevez une par jour quand le feu s’apaise. Touchez « Griller une guimauve ».','Recibes uno al día cuando el fuego se calma. Toca «Tostar malvavisco».'],
'炎のそばで、じっくり':['Slowly, near the flame','Doucement, près de la flamme','Despacio, cerca de la llama'],
'指で炎に近づけます。色づいたら「食べる」を押してください。':['Drag it near the flame. When it turns golden, tap “Eat.”','Glissez-la près de la flamme. Une fois dorée, touchez « Manger ».','Arrástralo cerca de la llama. Cuando se dore, toca «Comer».'],
'今日よかったことも、1つ':['One good thing, too','Une belle chose aussi','También algo bueno'],
'書いて火にくべると、夜空に星が増えます。書かずに進んでもかまいません。':['Offer it to the fire and a star appears in the sky. You can also skip this.','Offrez-la au feu et une étoile apparaît. Vous pouvez aussi passer.','Ofrécelo al fuego y aparecerá una estrella. También puedes omitirlo.'],
'音や場所も、変えられます':['Change the sound and place','Changez le son et le lieu','Cambia el sonido y el lugar'],
'音、キャンプ場と道具、お知らせは、ここから選べます。':['Sound, campsites & gear, and reminders are up here.','Le son, les lieux, le matériel et les rappels sont ici.','Aquí están el sonido, los lugares, el equipo y los avisos.'],
'次へ':['Next','Suivant','Siguiente'],
'眠る夜は、ここから':['When you’re ready to sleep','Quand vient le sommeil','Cuando quieras dormir'],
'「このまま眠る」を押すと、熾火になり、音も静かに消えます。これで案内は終わりです。':['Tap “Drift off now” and the fire fades to embers as the sound goes quiet. That’s the tour.','Touchez « S’endormir ainsi » : le feu devient braises et le son s’éteint. La visite est finie.','Toca «Dormir así»: quedan las brasas y el sonido se apaga. Fin del recorrido.'],
'案内を終える':['Finish','Terminer','Terminar'],
'案内をやめました':['Tour ended','Visite terminée','Recorrido terminado'],
'よい夜を':['Have a good night','Bonne soirée','Que tengas buena noche'],
'「使い方」から、いつでも見直せます。':['Tap “How to” to see it again anytime.','Touchez « Guide » pour la revoir quand vous voulez.','Toca «Guía» para verlo de nuevo cuando quieras.'],
'夜の森で燃える焚き火':['A campfire burning in the night','Un feu de camp dans la nuit','Una fogata en la noche'],
'薪と炎と愚痴の夜':['Wood, Fire & Grumbles','Bois, feu et râleries','Leña, fuego y quejas'],
'焚き火の音':['Campfire','Feu de camp','Fogata'],
'よく燃えています':['Burning bright','Le feu brûle bien','Arde con fuerza'],
'おだやかな火です':['A gentle fire','Un feu tranquille','Un fuego tranquilo'],
'小さな火です':['A small flame','Une petite flamme','Una llama pequeña'],
'熾火が光っています':['Embers are glowing','Les braises rougeoient','Las brasas brillan'],
'音の設定':['Sound settings','Réglages du son','Ajustes de sonido'],
'キャンプ場と道具':['Campsites & gear','Lieux et matériel','Lugares y equipo'],
'お知らせの設定':['Reminder settings','Réglages des rappels','Ajustes de avisos'],
'火は消えません。しばらくすると文字も消えます。':['The fire won’t go out. These words will fade soon.','Le feu ne s’éteindra pas. Ce texte va s’effacer.','El fuego no se apaga. Este texto se irá pronto.'],
'熾火の時間です。薪をくべると、また燃えます。':['Ember time. Add wood and it will burn again.','L’heure des braises. Ajoutez du bois pour raviver le feu.','Hora de las brasas. Echa leña y volverá a arder.'],
'薪を組み直す':['Rebuild fire','Refaire le feu','Rearmar fuego'],
'おやすみモード':['Sleep mode','Mode sommeil','Modo dormir'],
'火つき':['Ignition','Allumage','Encendido'],
'炎の高さ':['Height','Hauteur','Altura'],
'長もち:計':['Burn time','Durée','Duración'],
'向き':['Turn','Tourner','Girar'],
'はずす':['Remove','Retirer','Quitar'],
'おまかせ':['Auto','Auto','Auto'],
'手で組む':['By hand','À la main','A mano'],
'火をつける':['Light it','Allumer','Encender'],
'火が弱まったら、薪をくべてください。':['When the fire gets low, add some wood.','Quand le feu baisse, ajoutez du bois.','Cuando baje el fuego, echa más leña.'],
'刃がひび割れの真上に来たら、振り下ろします。':['Swing when the blade is right above the crack.','Frappez quand la lame est juste au-dessus de la fente.','Golpea cuando el filo esté justo sobre la grieta.'],
'振り下ろす':['Swing','Frapper','Golpear'],
'文は残さず、種類と回数だけ端末に記録':['Words aren’t saved, only topic counts','Texte non gardé, seulement le compte','El texto no se guarda, solo el conteo por tema'],
'消す':['Clear','Effacer','Borrar'],
'燃やしたい言葉':['Words to burn','Mots à brûler','Palabras para quemar'],
'愚痴を書いて、火にくべる':['Write a grumble and toss it in the fire','Écrivez une râlerie et jetez-la au feu','Escribe una queja y échala al fuego'],
'燃やす':['Burn','Brûler','Quemar'],
'指で動かして、火のそばへ。':['Drag it close to the fire.','Glissez-la près du feu.','Arrástralo cerca del fuego.'],
'裏返す':['Flip','Retourner','Voltear'],'食べる':['Eat','Manger','Comer'],'しまう':['Put away','Ranger','Guardar'],
'今日よかったことを1つ、火にくべませんか。':['How about giving the fire one good thing from today?','Et si vous offriez au feu une belle chose de la journée?','¿Le das al fuego algo bueno de hoy?'],
'言葉は残さず、夜空に星が1つ増えます。':['The words won’t be saved. You’ll get one new star in the sky.','Les mots ne sont pas gardés. Une étoile s’ajoute au ciel.','Las palabras no se guardan. Aparecerá una estrella en el cielo.'],
'今日よかったこと':['One good thing today','Une belle chose aujourd’hui','Algo bueno de hoy'],
'小さなことで大丈夫です':['Something small is fine','Même une petite chose','Puede ser algo pequeño'],
'くべる:星':['Offer','Offrir','Ofrecer'],
'今日はやめておく':['Not today','Pas aujourd’hui','Hoy no'],
'モード':['Mode','Mode','Modo'],
'眺める':['Watch','Regarder','Mirar'],'くべる':['Stoke','Attiser','Avivar'],'割る':['Chop','Fendre','Partir'],
'閉じる':['Close','Fermer','Cerrar'],
'すべて無料で使えます。好きなものを選んでください。':['Everything is free. Pick what you like.','Tout est gratuit. Choisissez ce qui vous plaît.','Todo es gratis. Elige lo que te guste.'],
'キャンプ場':['Campsite','Lieu','Lugar'],'空':['Sky','Ciel','Cielo'],'道具':['Gear','Matériel','Equipo'],
'今の時刻に合わせる':['Match real time','À l’heure réelle','Según la hora'],'いつも夜':['Always night','Toujours la nuit','Siempre noche'],
'空の明るさと、月の動きや形が、実際の時間とともに変わります。':['The light of the sky and the moon’s path and shape follow real time.','La lumière du ciel, la course et la forme de la lune suivent l’heure réelle.','La luz del cielo y el recorrido y la forma de la luna siguen la hora real.'],
'15分のばす':['15 more min','15 min de plus','15 min más'],'起きる':['Wake up','Se lever','Despertar'],
'炎が少しずつ落ちて、熾火になります。音も小さくなって消えます。大きくはぜる音は出ません。':['The flames slowly settle into embers and the sound fades away. No loud pops.','Les flammes deviennent peu à peu des braises et le son s’éteint. Aucun craquement fort.','Las llamas se vuelven brasas poco a poco y el sonido se apaga. Sin chasquidos fuertes.'],
'音が消えるまでの時間':['Sound fades out in','Le son s’éteint après','El sonido se apaga en'],
'15分':['15 min','15 min','15 min'],'30分':['30 min','30 min','30 min'],'45分':['45 min','45 min','45 min'],'60分':['60 min','60 min','60 min'],
'そのあと':['After that','Ensuite','Después'],
'熾火を残す':['Keep embers','Garder les braises','Dejar las brasas'],'真っ暗にする':['Go dark','Écran noir','Todo oscuro'],
'熾火を残すと、画面は朝までついたままです。充電しながらお使いください。':['With embers on, the screen stays lit until morning. Please keep your phone charging.','Avec les braises, l’écran reste allumé jusqu’au matin. Laissez le téléphone en charge.','Con las brasas, la pantalla queda encendida hasta la mañana. Deja el teléfono cargando.'],
'画面の向き':['Screen direction','Sens de l’écran','Orientación'],
'そのまま':['As is','Normal','Normal'],'右に回す':['Turn right','À droite','A la derecha'],'左に回す':['Turn left','À gauche','A la izquierda'],
'横向きに寝て見るとき、焚き火を顔の向きに合わせられます。':['Lying on your side? Turn the fire to match.','Couché sur le côté? Tournez le feu pour le voir droit.','¿Te acuestas de lado? Gira el fuego para verlo derecho.'],
'音も流す':['Play sound','Avec le son','Con sonido'],'おやすみなさい':['Good night','Bonne nuit','Buenas noches'],
'相談できるところ':['Places to talk','Où trouver de l’aide','Dónde encontrar apoyo'],
'つらかったですね':['That sounds really hard','Ça semble vraiment difficile','Eso suena muy difícil'],
'書いてくれて、ありがとうございます。ひとりで抱えないでください。話を聞いてくれる人がいます。':['Thank you for writing it down. You don’t have to carry this alone. Someone is ready to listen.','Merci de l’avoir écrit. Vous n’avez pas à porter ça sans aide. Quelqu’un est là pour vous écouter.','Gracias por escribirlo. No tienes que cargar con esto a solas. Hay alguien que puede escucharte.'],
'音':['Sound','Son','Sonido'],'まわりの音':['Surroundings','Ambiance','Ambiente'],
'音を消す':['Sound off','Couper le son','Quitar sonido'],'音をつける':['Sound on','Activer le son','Activar sonido'],'なし':['Off','Aucun','No'],
'まわりの音（{0}）':['Surroundings ({0})','Ambiance ({0})','Ambiente ({0})'],
'虫の声':['Crickets','Grillons','Grillos'],'波の音':['Waves','Vagues','Olas'],'風の音':['Wind','Vent','Viento'],'風と粉雪':['Wind & snow','Vent et neige','Viento y nieve'],
'お知らせ':['Reminders','Rappels','Avisos'],
'お知らせは、iPhoneアプリ版で届きます。':['Reminders arrive in the iPhone app.','Les rappels arrivent dans l’app iPhone.','Los avisos llegan en la app para iPhone.'],
'お知らせを受けとる':['Get reminders','Recevoir des rappels','Recibir avisos'],'火をおこす時刻':['Fire time','Heure du feu','Hora del fuego'],
'薪が乾いたとき':['When wood is dry','Quand le bois est sec','Cuando la leña esté seca'],'熾火が残っている夜':['When embers remain','Quand il reste des braises','Cuando queden brasas'],
'しばらく来ていないとき（週1回まで）':['If I’ve been away (once a week at most)','Après une absence (1 fois par semaine max.)','Si no he venido (máx. 1 vez por semana)'],
'小枝':['Twigs','Brindilles','Ramitas'],'着火用':['Kindling','Pour allumer','Para prender'],'杉':['Cedar','Cèdre','Cedro'],'明るい炎':['Bright','Vive','Viva'],'ナラ':['Oak','Chêne','Roble'],'長くもつ':['Lasting','Durable','Duradero'],
'割り薪':['Split','Fendu','Partida'],'0本':['0','0','0'],'{0}本':['{0}','{0}','{0}'],'生木{0}本':['{0} green','{0} vert|{0} verts','{0} verde|{0} verdes'],
'生木':['Green wood','Bois vert','Leña verde'],
'選んだ薪':['Selected','Choisie','Elegido'],'息を吹く':['Blow','Souffler','Soplar'],'強める':['Boost','Raviver','Avivar'],
'合掌組み':['Teepee','Tipi','Tipi'],'井桁組み':['Log cabin','Cabane','Cabaña'],'並べ組み':['Side by side','Côte à côte','En paralelo'],'自由組み':['Freestyle','Libre','Libre'],'小枝だけ':['Twigs only','Brindilles seules','Solo ramitas'],
'炎が高く、早く燃えます。':['tall flames, burns fast.','flammes hautes, brûle vite.','llamas altas, arde rápido.'],
'力強く、安定して燃えます。':['strong and steady.','puissant et stable.','fuerte y estable.'],
'炎は低く広く、長もちします。':['low, wide flames that last.','flammes basses et larges, qui durent.','llamas bajas y anchas que duran.'],
'すき間が多いほど、よく燃えます。':['more gaps, better burn.','plus il y a d’air, mieux ça brûle.','más aire, mejor arde.'],
'すぐ燃えますが、すぐ終わります。':['quick to light, quick to go.','s’allume vite, s’éteint vite.','prende rápido y se acaba rápido.'],
'炎が高い':['Tall','Haut','Alta'],'力強い':['Strong','Puissant','Fuerte'],'長もち':['Lasting','Durable','Duradera'],
'まず、薪を1本おいてください。':['First, place a log.','Placez d’abord une bûche.','Primero, coloca un leño.'],
'火がつきました':['The fire is lit','Le feu est allumé','El fuego está encendido'],
'まだ小さな火です。ゆっくり育つのを待ちましょう。':['It’s still small. Let it grow slowly.','Il est encore petit. Laissez-le grandir.','Todavía es pequeño. Deja que crezca despacio.'],
'{0}に組んでいます。':['Building: {0}','Montage : {0}','Armando: {0}'],
'{0}：{1}':['{0}: {1}','{0} : {1}','{0}: {1}'],
'好きな場所で指をはなすと、落ちつきます。':['Let go anywhere and it will settle.','Relâchez où vous voulez.','Suéltalo donde quieras.'],
'薪を選んで組むか、「おまかせ」を押します。':['Pick wood to stack, or tap Auto.','Choisissez du bois ou touchez Auto.','Elige leña o toca Auto.'],
'指で動かせます。「向き」で立てかけます。':['Drag to move. Tap Turn to lean it.','Glissez pour déplacer. Tourner pour l’appuyer.','Arrastra para mover. Girar para apoyarlo.'],
'もう何本か足してみましょう。':['Try adding a few more.','Ajoutez-en quelques autres.','Agrega algunos más.'],
'パートナー':['your partner','le couple','la pareja'],'家事':['housework','les tâches ménagères','las tareas de la casa'],'子育て':['the kids','les enfants','los hijos'],'仕事':['work','le travail','el trabajo'],'お金':['money','l’argent','el dinero'],'親せき・近所':['family & neighbors','la famille et les voisins','la familia y los vecinos'],'疲れ':['being tired','la fatigue','el cansancio'],'スマホ・ゲーム':['phones & games','les écrans','el celular y los juegos'],'話を聞かない':['not being heard','le manque d’écoute','que no te escuchan'],
'マシュマロ ×{0}':['Marshmallow ×{0}','Guimauve ×{0}','Malvavisco ×{0}'],







'それは、怒りたくもなりますね':['Anyone would be angry','Il y a de quoi être en colère','Es normal que te enoje'],'それは、しんどいですね':['That sounds exhausting','Ça semble épuisant','Eso suena agotador'],
'また、あったのですね':['It happened again','C’est encore arrivé','Pasó otra vez'],'ずっと、続いているのですね':['This has gone on a while','Ça dure depuis longtemps','Esto lleva mucho tiempo'],
'火が、代わりに怒ります。':['The fire will be angry for you.','Le feu se fâche à votre place.','El fuego se enoja por ti.'],'火が、代わりに燃えます。':['The fire will burn for you.','Le feu brûle à votre place.','El fuego arde por ti.'],
'積もった分まで、火が代わりに怒ります。':['The fire is angry for all of it.','Le feu se fâche pour tout ce qui s’est accumulé.','El fuego se enoja por todo lo acumulado.'],
'ことばは、灰になりました':['Your words are ash now','Vos mots sont en cendres','Tus palabras ya son ceniza'],'火も、ゆっくり静まっていきます。':['The fire is slowly settling, too.','Le feu s’apaise doucement, lui aussi.','El fuego también se va calmando.'],
'火が静まりました。今日は、ここまでにしませんか。':['The fire has settled. Shall we leave it here for today?','Le feu s’est apaisé. On s’arrête là pour aujourd’hui?','El fuego se calmó. ¿Lo dejamos aquí por hoy?'],
'火が静まりました。今日は、ここまでにしませんか。マシュマロを1つどうぞ。':['The fire has settled. Shall we leave it here for today? Have a marshmallow.','Le feu s’est apaisé. On s’arrête là pour aujourd’hui? Voici une guimauve.','El fuego se calmó. ¿Lo dejamos aquí por hoy? Toma un malvavisco.'],
'今日の火は、ここまでです。':['That’s all for tonight’s fire.','C’est tout pour le feu de ce soir.','Eso es todo por el fuego de hoy.'],
'このまま眠る':['Drift off now','S’endormir ainsi','Dormir así'],'マシュマロを焼く':['Roast marshmallow','Griller une guimauve','Tostar malvavisco'],'まだ燃やす':['Burn more','Brûler encore','Quemar más'],
'消しました':['Cleared','Effacé','Borrado'],'回数もマシュマロも星も、最初からです。':['Counts, marshmallows and stars start over.','Comptes, guimauves et étoiles repartent à zéro.','Conteos, malvaviscos y estrellas empiezan de cero.'],
'いい一日の火です':['A fire for a good day','Le feu d’une belle journée','El fuego de un buen día'],
'よかったことが、{0}個目の星になりました。':['Your good thing became star no. {0}.','Votre belle chose est devenue l’étoile nº {0}.','Tu buen momento es ahora la estrella n.º {0}.'],
'黒こげ':['Burnt black','Carbonisée','Carbonizado'],'苦いけれど、中はとろとろです。':['Bitter, but gooey inside.','Amère, mais fondante à l’intérieur.','Amargo, pero derretido por dentro.'],
'こんがり、完璧':['Golden perfection','Dorée à point','Dorado perfecto'],'外はカリッ、中はとろり。':['Crisp outside, melty inside.','Croustillante dehors, fondante dedans.','Crujiente por fuera, suave por dentro.'],
'香ばしい':['Nice and toasty','Bien grillée','Bien tostado'],'少し焦げたところが、おいしいです。':['The charred bits taste best.','Les petits coins brûlés sont les meilleurs.','Lo tostadito es lo más rico.'],
'片面だけこんがり':['Golden on one side','Dorée d’un seul côté','Dorado de un lado'],'裏返すと、もっとおいしく焼けます。':['Flip it next time for an even better roast.','Retournez-la la prochaine fois, ce sera encore meilleur.','Voltéalo la próxima vez y quedará mejor.'],
'ほんのり':['Lightly warm','À peine dorée','Apenas tibio'],'やさしい甘さです。':['Soft and sweet.','Douce et sucrée.','Suave y dulce.'],'ほぼ生':['Nearly raw','Presque crue','Casi crudo'],'ふわふわのままです。':['Still fluffy.','Encore toute moelleuse.','Sigue esponjoso.'],
'火がつきました！':['It’s on fire!','Elle a pris feu!','¡Se prendió!'],'焦げてきました。':['It’s starting to char.','Elle commence à brûler.','Se está quemando.'],'こんがり。裏返しましょう。':['Golden. Time to flip.','Dorée. Retournez-la.','Dorado. Voltéalo.'],'両面こんがり。食べごろです。':['Golden all over. Ready to eat.','Dorée partout. C’est prêt.','Dorado por ambos lados. ¡Listo!'],'色づいてきました。':['It’s getting some color.','Elle prend de la couleur.','Va tomando color.'],'もう少し火のそばへ。':['A little closer to the fire.','Un peu plus près du feu.','Un poco más cerca del fuego.'],'じっくり焼いています。':['Roasting slowly.','Elle grille doucement.','Se tuesta despacio.'],
'「割る」で薪をつくれます。一晩乾くと、よく燃えます。':['Make firewood in Chop. It burns best after drying overnight.','Fendez du bois dans Fendre. Il brûle mieux après une nuit.','Haz leña en Partir. Arde mejor tras secarse una noche.'],
'まだ生木です。けむたいので、明日まで乾かすのがおすすめ。':['Still green and smoky. Better to dry it until tomorrow.','Encore vert, il fume. Mieux vaut attendre demain.','Aún está verde y hace humo. Mejor espera a mañana.'],
'芯をとらえた！ 気持ちよく割れました。':['Dead center! A clean split.','En plein cœur! Bien fendu.','¡Justo al centro! Corte limpio.'],'割れました。':['Split.','Fendu.','Partido.'],
' 薪棚はいっぱいです。':[' The woodshed is full.',' L’abri à bois est plein.',' El leñero está lleno.'],' 薪棚に{0}本。明日には乾きます。':[' {0} in the shed. Dry by tomorrow.',' {0} à l’abri. Sec demain.',' {0} en el leñero. Mañana estará seca.'],
'ひびが広がりました。次で割れます。':['The crack is wider. One more swing.','La fente s’élargit. Encore un coup.','La grieta creció. Un golpe más.'],'芯を外しました。ひび割れを狙ってください。':['Off center. Aim for the crack.','À côté. Visez la fente.','Fallaste. Apunta a la grieta.'],
'熾火に小枝や薪をのせると、また燃えます。':['Lay twigs or wood on the embers to burn again.','Posez du bois sur les braises pour le raviver.','Pon ramitas o leña en las brasas y volverá a arder.'],'薪をくべるころです。':['Time to add wood.','C’est le moment d’ajouter du bois.','Es hora de echar leña.'],'薪は指で動かせます。弱まったら、くべてください。':['Drag logs to move them. Add wood when it gets low.','Glissez les bûches. Ajoutez du bois si le feu baisse.','Mueve los leños con el dedo. Echa más si baja el fuego.'],
'森':['Forest','Forêt','Bosque'],'湖畔':['Lakeside','Lac','Lago'],'雪原':['Snowfield','Neige','Nieve'],'いまここ':['Here now','Ici','Aquí'],
'ランタン':['Lantern','Lanterne','Farol'],'手元をあたたかく照らします':['Casts a warm glow','Une lueur chaude','Da una luz cálida'],'ケトル':['Kettle','Bouilloire','Tetera'],'焚き火のそばで湯気が立ちます':['Steams beside the fire','Fume près du feu','Humea junto al fuego'],
'鍛造の斧':['Forged axe','Hache forgée','Hacha forjada'],'波紋の広い刃。火花が散り、重く低い音で割れます':['Wide patterned blade, sparks and a deep thud','Lame large à motifs, étincelles et son grave','Hoja ancha con vetas, chispas y golpe grave'],
'炎色の松ぼっくり':['Color pinecone','Cocotte colorée','Piña de colores'],'炎が青緑にゆらめきます':['Turns the flames blue-green','Teinte les flammes de bleu-vert','Tiñe las llamas de verde azulado'],
'使用中':['In use','Utilisé','En uso'],'使う':['Use','Utiliser','Usar'],'ぜんぶ入り ¥{0}':['Everything ¥{0}','Tout ¥{0}','Todo ¥{0}'],
'割り薪がありません':['No split wood','Pas de bois fendu','No hay leña partida'],'「割る」でつくると、明日から使えます。':['Make some in Chop and use it tomorrow.','Préparez-en dans Fendre pour demain.','Hazla en Partir y úsala mañana.'],
'熾火が、しずかに残っています。':['The embers glow quietly.','Les braises veillent en silence.','Las brasas siguen en silencio.'],'火は、しずかに眠りました。':['The fire has gone to sleep.','Le feu s’est endormi.','El fuego se durmió.'],
'あと{0}分で音が消え、熾火だけが残ります':['Sound fades in {0} min, embers stay','Son coupé dans {0} min, les braises restent','El sonido se apaga en {0} min, quedan las brasas'],'あと{0}分で、火がしずかに消えます':['The fire goes out in {0} min','Le feu s’éteint dans {0} min','El fuego se apaga en {0} min'],
'薪が乾きました':['Your wood is dry','Votre bois est sec','Tu leña está seca'],'昨日割った薪{0}本が、よく燃えるころです。':['The {0} logs you split are ready to burn.','Les {0} bûches fendues sont prêtes à brûler.','Los {0} leños que partiste ya arden bien.'],
'熾火がまだ赤く残っています':['The embers are still red','Les braises sont encore rouges','Las brasas siguen rojas'],'息を吹けば、すぐに火が起きます。':['One breath and the fire is back.','Un souffle et le feu repart.','Un soplo y vuelve el fuego.'],'薪をのせれば、また火が起きます。':['Add wood and the fire is back.','Ajoutez du bois et le feu repart.','Echa leña y vuelve el fuego.'],
'火をおこす時間です':['Time to light the fire','C’est l’heure du feu','Hora de encender el fuego'],'今夜は風がおだやかです。':['The wind is calm tonight.','Le vent est doux ce soir.','Esta noche el viento está en calma.'],'今日の分を、燃やしにきませんか。':['Come burn today’s grumbles.','Venez brûler les râleries du jour.','Ven a quemar las quejas de hoy.'],'5分だけ、火のそばで。':['Just five minutes by the fire.','Cinq minutes près du feu.','Solo cinco minutos junto al fuego.'],'薪を組むところから、ゆっくりどうぞ。':['Take your time, starting with the wood.','Prenez votre temps, une bûche à la fois.','Con calma, empieza por la leña.'],
'薪棚はそのままです':['Your woodshed is waiting','Votre bois vous attend','Tu leñero te espera'],'気が向いた夜に、どうぞ。':['Come by any night you like.','Passez un soir, quand vous voudrez.','Pasa la noche que quieras.'],
'通知が許可されていません。iPhoneの「設定」→「通知」→「薪と炎」で許可してください。':['Notifications are off. Turn them on in Settings → Notifications → Wood & Fire.','Les notifications sont désactivées. Activez-les dans Réglages → Notifications → Bois et feu.','Las notificaciones están desactivadas. Actívalas en Configuración → Notificaciones → Leña y fuego.'],
'このiPhoneの中だけで予約します。情報が外に送られることはありません。':['Scheduled on this iPhone only. Nothing is sent anywhere.','Programmés sur cet iPhone seulement. Rien n’est envoyé.','Se programan solo en este iPhone. No se envía nada.'],
'{0}日目の夜':['Night {0}','Nuit {0}','Noche {0}'],'昨夜の熾火が、まだ赤く残っていました。':['Last night’s embers were still red.','Les braises d’hier étaient encore rouges.','Las brasas de anoche seguían rojas.'],'おかえりなさい。熾火から、また火をおこします。':['Welcome back. Let’s wake the fire from its embers.','Bon retour. Ravivons le feu à partir des braises.','Qué bueno verte. Revivamos el fuego desde las brasas.'],' 割った薪が{0}本、乾いています。':[' {0} split logs are dry.',' {0} bûches fendues sont sèches.',' {0} leños partidos están secos.']};
function t(k,...a){let s=k;if(lang!='ja'){const e=D[k];if(!e){miss.add(k);s=k.replace(/:.*$/,'')}else s=e[ix]}else s=k.replace(/:(計|星)$/,'');
 if(s.includes('|')){const[p,q]=s.split('|');s=(lang=='fr'?a[0]<2:a[0]==1)?p:q}
 s=s.replace(/\{(\d)\}/g,(_,i)=>a[i]);return lang=='fr'?s.replace(/ ([:»])/g,NB+'$1').replace(/« /g,'«'+NB):s}
// HTMLに書いてある日本語を置きかえる
function page(){const J=/[\u3040-\u30ff\u4e00-\u9fff]/;document.documentElement.lang=lang=='fr'?'fr-CA':lang;if(lang=='ja')return;document.title=t(document.title);
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n=[];while(w.nextNode())n.push(w.currentNode);
 for(const x of n){const s=x.nodeValue.trim(),p=x.parentElement;if(!s||!J.test(s)||p.closest('script,style,#sos'))continue;x.nodeValue=x.nodeValue.replace(s,t(p.dataset.t||s))}
 for(const e of document.querySelectorAll('[aria-label],[placeholder]'))for(const a of['aria-label','placeholder']){const v=e.getAttribute(a);if(v&&J.test(v))e.setAttribute(a,t(v))}
 for(const e of document.querySelectorAll('#words,#gwords'))e.maxLength=120}

// ---- 書かれた言葉の見分け（アクセント記号とアポストロフィを外してくらべる）
const flat=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').replace(/œ/g,'oe').replace(/\s+/g,' ');
const K={
en:{'パートナー':'husband|hubby|wife|boyfriend|girlfriend|partner|spouse|fiance','家事':'laundry|dish(?:es)?\\b|socks?\\b|cook|dinner|lunch|clean|trash|garbage|toilet|bathroom|vacuum|chore|grocer|mess|tidy|kitchen|housework','子育て':'kids?\\b|child|sons?\\b|daughter|baby|toddler|teen|homework|daycare|school|diaper|bedtime','仕事':'work|jobs?\\b|boss|manager|co-?work|colleague|meeting|client|customer|deadline|overtime|shifts?\\b|email|office|commute','お金':'money|bills?\\b|rent\\b|mortgage|paycheck|salary|expensive|price|tax|debt|broke\\b|loan|overpriced|afford','親せき・近所':'in-?laws?\\b|(?:mother|father|sister|brother)|moms?\\b|dads?\\b|parents|aunt|uncle|cousin|neighbo|relatives|family','疲れ':'tired|exhaust|sleep|insomnia|worn out|burn(?:ed|t) out|headache|back pain|sore\\b|fatigue','スマホ・ゲーム':'phone|texts?\\b|texting|reply|ghosted|left on read|instagram|tiktok|facebook|youtube|games?\\b|gaming|screen|wi-?fi','話を聞かない':'listen|ignor|told (?:you|him|her|them)|forgot|forget|how many times|interrupt'},
fr:{'パートナー':'mari\\b|femme|conjoint|blonde\\b|chum\\b|copain|copine|partenaire|epou[xs]','家事':'lessive|lavage|vaisselle|bas\\b|chaussette|cuisin|souper|diner|repas|menage|nettoy|poubelle|vidange|toilette|epicerie|ramass|rang(?:e|er)\\b|balai','子育て':'enfant|fils\\b|filles?\\b|bebe|ados?\\b|devoirs|garderie|ecole|couches?\\b','仕事':'travail|boulot|jobs?\\b|patron|boss|gestionnaire|collegue|reunion|client|echeance|heures sup|bureau|courriel','お金':'argent|facture|loyer|hypotheque|salaire|pai?ye?\\b|cher(?:e|s|es)?\\b|prix|impot|dette|taxes?\\b','親せき・近所':'belle-?(?:mere|famille|soeur)|beau-?(?:pere|frere)|mere\\b|pere\\b|parents|frere|soeur|tante|oncle|cousin|voisin|famille','疲れ':'fatigu|epuis|creve|dormi|dors\\b|sommeil|insomnie|mal de tete|mal au dos','スマホ・ゲーム':'telephone|cell(?:ulaire)?\\b|texto|repond|instagram|tiktok|facebook|youtube|jeux?\\b|ecran|wi-?fi','話を聞かない':'ecout|ignore|oubli|combien de fois|deja dit|interromp|coupe la parole'},
es:{'パートナー':'espos[oa]|marido|mujer\\b|novi[oa]\\b|pareja|conyuge','家事':'ropa|lavar|platos?\\b|trastes|calcetin|cocin|cena|comida|limpi|basura|bano\\b|ordenar|super\\b|mandado|aspirar','子育て':'hij[oa]|nin[oa]s?\\b|bebe|adolescente|tareas?\\b|guarderia|escuela|panal','仕事':'trabaj|jef[ea]|oficina|colega|companer|reunion|junta\\b|cliente|fecha limite|horas extra|turno|correo','お金':'dinero|plata\\b|renta\\b|alquiler|hipoteca|sueldo|salario|car[oa]s?\\b|precio|impuesto|deuda|prestamo|factura|biles\\b','親せき・近所':'suegr|cunad|mama\\b|papa\\b|madre|padre|herman|ti[oa]s?\\b|prim[oa]s?\\b|vecin|familia','疲れ':'cansa|agotad|sueno\\b|dormi|insomnio|dolor de','スマホ・ゲーム':'celular|telefono|mensaje|visto\\b|contest|instagram|tiktok|facebook|youtube|juegos?\\b|pantalla|whatsapp|wi-?fi','話を聞かない':'escuch|ignor|olvid|cuantas veces|ya te dije|interrump|hacen? caso'}};
const R=lang=='ja'?{}:Object.fromEntries(Object.entries(K[lang]).map(([k,v])=>[k,new RegExp('\\b(?:'+v+')')]));
const kinds=s=>{const f=flat(s);return Object.keys(R).filter(k=>R[k].test(f))};
// 命にかかわる言葉は、画面の言葉に関係なく、いつも全部の言語で見る
const S=new RegExp('\\b(?:'+[
'kill(?:ing)? my ?self|kms\\b|suicid|end(?:ing)? (?:my (?:own )?life|it all)|(?:want|wanna|going|ready|rather|wish i could|hope i) (?:to |just )*die\\b|wish i (?:was|were) (?:dead|never born)|(?:dont|do not|didnt) (?:want to|wanna) (?:live|be alive|be here|exist|wake up)|better off (?:dead|without me)|(?:hurt|harm|cut)(?:ing|ting)? my ?self|self.?harm|(?:no|any) reason to live|cant go on|(?:want to|wanna) disappear|not worth living|tired of (?:living|being alive)|unalive',
'(?:me|veux|vais) (?:me )?tuer|en finir avec (?:la|ma) vie|(?:veux|vais) en finir|(?:veux|voudrais|envie de|prefere|aimerais|aimerai) (?:juste |bien )?(?:mourir|disparaitre|crever|etre morte?)|mettre fin a mes jours|(?:plus|pas) (?:envie de |capable de |le gout de )?vivre|veux plus etre la|automutil|mautomutil|me faire (?:du )?mal|me (?:couper|ouvrir) les veines|mieux sans moi|fatiguee? de vivre|raison de vivre',
'matarme|(?:quiero|quisiera|ganas de|prefiero|preferiria) (?:morir(?:me)?|desaparecer|estar muert[oa])|no quiero (?:vivir|seguir viv|seguir aqui|existir|despertar)|quitarme la vida|(?:acabar|terminar) con (?:mi vida|todo)|(?:hacerme|me hago) dano|lastimarme|autolesi|cortarme (?:las venas|los brazos)|mejor sin mi|cansad[oa] de vivir|raz[o]n(?:es)? para vivir|ganas de vivir'].join('|')+')');
const sos=s=>S.test(flat(s));
// ---- 相談窓口：住んでいる場所は聞かず、端末の時間帯で日本かどうかだけを見る
function help(){const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'',jp=tz=='Asia/Tokyo',el=document.querySelector('#sos [role=dialog]');if(lang=='ja'&&jp)return;
 const T={ja:['988 に電話する（米国・カナダ）','24時間・通話無料。英語。日本語の通訳は、つながってから相談してください','988 にテキストを送る','そのほかの国の相談先を見る','いま命の危険を感じるときは、911（米国・カナダ）か、今いる国の緊急番号に連絡してください。'],
 en:['Call 988 (U.S. & Canada)','Free, 24 hours a day','Text 988','Find a helpline in another country','If your life is in danger right now, call 911 (U.S. & Canada) or your local emergency number.'],
 fr:['Appeler le 988 (Canada et États-Unis)','Gratuit, jour et nuit. Service en français au Canada','Texter au 988','Trouver une ligne d’aide dans un autre pays','Si votre vie est en danger maintenant, composez le 911 (Canada et États-Unis) ou le numéro d’urgence local.'],
 es:['Llamar al 988 (EE. UU. y Canadá)','Gratis, las 24 horas. En EE. UU., marca 2 para español','Enviar un mensaje de texto al 988','Buscar una línea de ayuda en otro país','Si tu vida corre peligro ahora mismo, llama al 911 (EE. UU. y Canadá) o al número de emergencia local.']}[lang];
 const a=(h,x,sm,c)=>`<a ${c?'class="tel" ':''}href="${h}">${x}${sm?`<small>${sm}</small>`:''}</a>`;
 const intl=a('tel:988',T[0],T[1],1)+a('sms:988',T[2],lang=='es'?'En EE. UU., envía AYUDA':'')+a('https://findahelpline.com/',T[3],'findahelpline.com')+`<p style="font-size:14px;color:var(--dim)">${T[4]}</p>`;
 if(lang=='ja'){const p=el.querySelector('a.tel');p.insertAdjacentHTML('beforebegin',intl);return}
 el.setAttribute('aria-label',t('相談できるところ'));const jpl=jp?a('tel:0120279338',{en:'In Japan: 0120-279-338',fr:'Au Japon : 0120-279-338',es:'En Japón: 0120-279-338'}[lang],'よりそいホットライン (Yorisoi Hotline)',1):'';
 el.innerHTML=`<div class="top"><h2>${t('つらかったですね')}</h2><button data-close>${t('閉じる')}</button></div><p>${t('書いてくれて、ありがとうございます。ひとりで抱えないでください。話を聞いてくれる人がいます。')}</p>`+jpl+intl}
page();help();
return{lang,t,miss,kinds,sos,D}})();
const tr=Lang.t;
