#!/usr/bin/env python3
"""英語・フランス語・スペイン語の案内ページ（紹介・サポート・プライバシー）を作る"""
import pathlib,re
root=pathlib.Path(__file__).resolve().parent.parent
css=re.search(r"<style>.*?</style>",(root/"index.html").read_text(encoding="utf-8"),re.S)[0]
M="digilab.apps.support+maki@gmail.com";URL="https://apps.apple.com/app/id6852423793"
P={
"en":dict(html="en",name="Wood, Fire & Grumbles",sup="Support",pri="Privacy Policy",get="Download on the App Store",req="For iPhone, iOS 16 or later",
 intro=["A campfire app for burning your grumbles and drifting off to sleep. Stack the wood, light the fire, and burn what bothered you today on a wooden board.","No ads, no sign-up. Everything is free to use."],
 slead="How to use Wood, Fire & Grumbles, and common questions.",faqh="Common questions",contact="Contact",
 ctext="Email us your iPhone model (for example, iPhone 15) and what went wrong. English, French, Spanish and Japanese are fine. A reply may take a few days.",
 faq=[("There’s no sound","Tap the speaker button at the top right. You can set the campfire and the surroundings separately on the same screen."),
 ("The fire is slow to grow","Add twigs, which catch quickly, or tap Blow in Stoke. A fire built only of oak can take more than two minutes."),
 ("Are my grumbles kept anywhere?","No. Only the number of times per topic is stored on your iPhone."),
 ("The screen stays on while I sleep","That is what “Keep embers” in Sleep mode does. Keep your iPhone charging, or choose “Go dark”."),
 ("I can’t burn the wood I just split","Freshly split wood is green. It dries overnight and then burns well."),
 ("Reminders don’t arrive","Turn on “Get reminders” from the bell button, then check Settings → Notifications → Wood & Fire on your iPhone."),
 ("How do I change the language?","The app follows your iPhone. To change it for this app only, open Settings → Apps → Wood & Fire → Language."),
 ("How do I delete my records?","Tap Clear in Burn, or delete the app.")],
 meta="App: Wood, Fire & Grumbles (iPhone) · Effective December 29, 2026",
 box=("In short","This app collects no information. Your grumbles are never saved or sent. There are no ads and no analytics."),
 sec=[("What you write","The text you type in Burn, and your good things of the day, are used only inside the app, to draw the burning board and to tell whether a grumble is like an earlier one. The text is not saved and is gone when you close the app. It never leaves your phone."),
 ("What is stored on your phone","The number of grumbles per topic (such as housework or work), combos, marshmallows, wood and stars, days used and the last day used, the campsite and gear you chose, volume, and reminder settings. These stay on your phone and are not sent to the developer. If you back up your iPhone, they may be included in that backup."),
 ("Reminders","Reminders are scheduled on your phone, and only if you allow them. They are not sent from a server."),
 ("Helplines","If what you write suggests you may be in serious distress, the app shows phone and text helplines. This check happens only on your phone and is neither recorded nor sent. A call, text or website opens only when you tap it, and that service’s own policies then apply."),
 ("Time zone","The app uses your phone’s time zone, on the phone only, to draw the sky and to choose which helplines to show. It does not ask for your location."),
 ("What we don’t collect","We do not ask for your name, email address, location, contacts, photos or microphone. There is no advertising or tracking, and we do not share or sell data to anyone."),
 ("Deleting your data","Clear in Burn erases counts, combos, marshmallows and stars. Deleting the app erases all of its data."),
 ("Changes and contact","If this policy changes, we will say so on this page.")],by="Operated by digilab. Contact: "),
"fr":dict(html="fr-CA",name="Bois, feu et râleries",sup="Assistance",pri="Politique de confidentialité",get="Télécharger dans l’App Store",req="Pour iPhone, iOS 16 ou version ultérieure",
 intro=["Une app de feu de camp pour brûler ses râleries et s’endormir en douceur. Empilez le bois, allumez le feu et brûlez sur une planche ce qui vous a agacé aujourd’hui.","Aucune publicité, aucune inscription. Tout est gratuit."],
 slead="Comment utiliser Bois, feu et râleries, et les questions courantes.",faqh="Questions courantes",contact="Nous écrire",
 ctext="Indiquez par courriel votre modèle d’iPhone (par exemple, iPhone 15) et le problème. Vous pouvez écrire en français, en anglais, en espagnol ou en japonais. La réponse peut prendre quelques jours.",
 faq=[("Il n’y a pas de son","Touchez le bouton du haut-parleur en haut à droite. Le volume du feu et celui de l’ambiance se règlent séparément au même endroit."),
 ("Le feu met du temps à grandir","Ajoutez des brindilles, qui prennent vite, ou touchez Souffler dans Attiser. Un feu fait seulement de chêne peut prendre plus de deux minutes."),
 ("Mes râleries sont-elles gardées?","Non. Seul le nombre de fois par sujet est enregistré dans votre iPhone."),
 ("L’écran reste allumé pendant mon sommeil","C’est l’effet de «\u00a0Garder les braises\u00a0» dans le Mode sommeil. Laissez l’iPhone en charge ou choisissez «\u00a0Écran noir\u00a0»."),
 ("Je ne peux pas brûler le bois que je viens de fendre","Le bois fraîchement fendu est vert. Il sèche pendant la nuit et brûle bien ensuite."),
 ("Les rappels n’arrivent pas","Activez «\u00a0Recevoir des rappels\u00a0» avec le bouton de la cloche, puis vérifiez Réglages → Notifications → Bois et feu."),
 ("Comment changer la langue?","L’app suit la langue de l’iPhone. Pour la changer dans cette app seulement, ouvrez Réglages → Apps → Bois et feu → Langue."),
 ("Comment effacer mes données?","Touchez Effacer dans Brûler ou supprimez l’app.")],
 meta="App : Bois, feu et râleries (iPhone) · En vigueur le 29 décembre 2026",
 box=("En bref","Cette app ne recueille aucun renseignement. Vos râleries ne sont jamais enregistrées ni envoyées. Il n’y a ni publicité ni outil d’analyse."),
 sec=[("Ce que vous écrivez","Le texte saisi dans Brûler et vos belles choses de la journée servent seulement dans l’app, à dessiner la planche qui brûle et à reconnaître une râlerie semblable. Le texte n’est pas enregistré et disparaît à la fermeture de l’app. Il ne quitte jamais votre téléphone."),
 ("Ce qui est enregistré dans votre téléphone","Le nombre de râleries par sujet (comme le ménage ou le travail), les combos, les guimauves, le bois et les étoiles, les jours d’utilisation et le dernier jour, le lieu et le matériel choisis, le volume et les réglages des rappels. Ces données restent dans votre téléphone et ne sont pas envoyées au développeur. Si vous sauvegardez votre iPhone, elles peuvent faire partie de la sauvegarde."),
 ("Rappels","Les rappels sont programmés dans votre téléphone, et seulement si vous les autorisez. Ils ne viennent pas d’un serveur."),
 ("Lignes d’aide","Si vos mots laissent croire que vous vivez une grande détresse, l’app affiche des lignes d’aide par téléphone et par texto. Cette vérification se fait seulement dans votre téléphone et n’est ni enregistrée ni envoyée. Un appel, un texto ou un site ne s’ouvre que si vous le touchez; les règles de ce service s’appliquent alors."),
 ("Fuseau horaire","L’app utilise le fuseau horaire de votre téléphone, sans l’envoyer, pour dessiner le ciel et choisir les lignes d’aide à afficher. Elle ne demande pas votre position."),
 ("Ce que nous ne recueillons pas","Nous ne demandons ni nom, ni adresse courriel, ni position, ni contacts, ni photos, ni micro. Il n’y a ni publicité ni suivi, et nous ne transmettons ni ne vendons de données à personne."),
 ("Effacer vos données","Effacer, dans Brûler, supprime les comptes, les combos, les guimauves et les étoiles. Supprimer l’app efface toutes ses données."),
 ("Modifications et contact","Toute modification de cette politique sera annoncée sur cette page.")],by="Exploité par digilab. Contact : "),
"es":dict(html="es",name="Leña, fuego y quejas",sup="Ayuda",pri="Política de privacidad",get="Descargar en el App Store",req="Para iPhone, iOS 16 o posterior",
 intro=["Una app de fogata para quemar tus quejas y quedarte dormido con calma. Arma la leña, enciende el fuego y quema en una tabla lo que te molestó hoy.","Sin anuncios ni registro. Todo es gratis."],
 slead="Cómo usar Leña, fuego y quejas, y preguntas frecuentes.",faqh="Preguntas frecuentes",contact="Contacto",
 ctext="Escríbenos con tu modelo de iPhone (por ejemplo, iPhone 15) y el problema. Puedes escribir en español, inglés, francés o japonés. La respuesta puede tardar unos días.",
 faq=[("No se oye nada","Toca el botón del altavoz, arriba a la derecha. En la misma pantalla puedes ajustar por separado la fogata y el ambiente."),
 ("El fuego tarda en crecer","Agrega ramitas, que prenden rápido, o toca Soplar en Avivar. Un fuego solo de roble puede tardar más de dos minutos."),
 ("¿Se guardan mis quejas?","No. Solo se guarda en tu iPhone el número de veces por tema."),
 ("La pantalla sigue encendida mientras duermo","Eso hace la opción «Dejar las brasas» del Modo dormir. Deja el iPhone cargando o elige «Todo oscuro»."),
 ("No puedo quemar la leña que acabo de partir","La leña recién partida está verde. Se seca durante la noche y después arde bien."),
 ("No llegan los avisos","Activa «Recibir avisos» con el botón de la campana y revisa Configuración → Notificaciones → Leña y fuego."),
 ("¿Cómo cambio el idioma?","La app sigue el idioma del iPhone. Para cambiarlo solo en esta app, abre Configuración → Apps → Leña y fuego → Idioma."),
 ("¿Cómo borro mis datos?","Toca Borrar en Quemar o elimina la app.")],
 meta="App: Leña, fuego y quejas (iPhone) · Vigente desde el 29 de diciembre de 2026",
 box=("En resumen","Esta app no recopila información. Tus quejas nunca se guardan ni se envían. No hay anuncios ni herramientas de análisis."),
 sec=[("Lo que escribes","El texto que escribes en Quemar y las cosas buenas del día se usan solo dentro de la app, para dibujar la tabla que arde y reconocer si una queja se parece a otra. El texto no se guarda y desaparece al cerrar la app. Nunca sale de tu teléfono."),
 ("Lo que se guarda en tu teléfono","El número de quejas por tema (como la casa o el trabajo), combos, malvaviscos, leña y estrellas, los días de uso y el último día, el lugar y el equipo elegidos, el volumen y los ajustes de avisos. Estos datos quedan en tu teléfono y no se envían al desarrollador. Si haces una copia de seguridad del iPhone, pueden incluirse en ella."),
 ("Avisos","Los avisos se programan en tu teléfono, y solo si los permites. No se envían desde un servidor."),
 ("Líneas de ayuda","Si lo que escribes sugiere que estás pasando por una crisis, la app muestra líneas de ayuda por teléfono y mensaje. Esta revisión ocurre solo en tu teléfono y no se registra ni se envía. Una llamada, un mensaje o un sitio se abre solo si lo tocas; entonces se aplican las reglas de ese servicio."),
 ("Zona horaria","La app usa la zona horaria de tu teléfono, sin enviarla, para dibujar el cielo y elegir qué líneas de ayuda mostrar. No pide tu ubicación."),
 ("Lo que no recopilamos","No pedimos nombre, correo electrónico, ubicación, contactos, fotos ni micrófono. No hay publicidad ni rastreo, y no compartimos ni vendemos datos a nadie."),
 ("Borrar tus datos","Borrar, en Quemar, elimina conteos, combos, malvaviscos y estrellas. Al eliminar la app se borran todos sus datos."),
 ("Cambios y contacto","Si esta política cambia, lo avisaremos en esta página.")],by="Operado por digilab. Contacto: ")}
def nav(l,f):return '<p><small>'+'　'.join(f'<a href="{u}">{n}</a>' if k!=l else n for k,n,u in(("ja","日本語","../"+f),("en","English","../en/"+f),("fr","Français","../fr/"+f),("es","Español","../es/"+f)))+'</small></p>'
E=lambda s:s.replace("&","&amp;")
for l,d in P.items():
    (root/l).mkdir(exist_ok=True)
    def page(f,title,body):(root/l/f).write_text(f'<!DOCTYPE html>\n<html lang="{d["html"]}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{E(title)}</title><meta name="description" content="{E(d["intro"][0])}">{css}</head><body><main>\n{body}\n{nav(l,f)}\n</main></body></html>\n',encoding="utf-8")
    mail=f'<a href="mailto:{M}">{M}</a>'
    page("index.html",d["name"],f'<img src="../icon-192.png" width="120" height="120" alt="">\n<h1>{E(d["name"])}</h1>'+"".join(f"<p>{x}</p>" for x in d["intro"])+f'<p><a class="get" href="{URL}">{d["get"]}</a><br><small>{d["req"]}</small></p><p><a href="support.html">{d["sup"]}</a>　／　<a href="privacy.html">{d["pri"]}</a></p>')
    page("support.html",d["sup"]+" | "+d["name"],f'<h1>{d["sup"]}</h1><p>{E(d["slead"])}</p><h2>{d["faqh"]}</h2><dl>'+"".join(f"<dt>{q}</dt><dd>{E(a)}</dd>" for q,a in d["faq"])+f'</dl><h2>{d["contact"]}</h2><p>{d["ctext"]}</p><p>{mail}</p><p><a href="privacy.html">{d["pri"]}</a></p>')
    page("privacy.html",d["pri"]+" | "+d["name"],f'<h1>{d["pri"]}</h1><p><small>{E(d["meta"])}</small></p><div class="box"><b>{d["box"][0]}</b><br>{d["box"][1]}</div>'+"".join(f"<h2>{i+1}. {h}</h2><p>{t}</p>" for i,(h,t) in enumerate(d["sec"]))+f'<p><small>{d["by"]}{mail}</small></p><p><a href="support.html">{d["sup"]}</a></p>')
# 日本語のページにも言語の切り替えを付ける
for f in("index.html","support.html","privacy.html"):
    p=root/f;s=p.read_text(encoding="utf-8")
    n='<p class="lang"><small>日本語　'+'　'.join(f'<a href="{l}/{f}">{t}</a>' for l,t in(("en","English"),("fr","Français"),("es","Español")))+'</small></p>'
    s=re.sub(r'<p class="lang">.*?</p>\n?',"",s);s=s.replace("</main>",n+"\n</main>");p.write_text(s,encoding="utf-8")
