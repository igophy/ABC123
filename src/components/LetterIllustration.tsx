import type { Word } from '../lib/letterTasks'

const ILLUSTRATION_LABELS: Record<Word, string> = {
  ape: 'Ape',
  is: 'Iskrem',
  orm: 'Orm',
  eple: 'Eple',
  ugle: 'Ugle',
  ål: 'Ål',
  mus: 'Mus',
  sol: 'Sol',
  løve: 'Løve',
  fisk: 'Fisk',
  rev: 'Rev',
  nese: 'Nese',
  vott: 'Vott',
  katt: 'Katt',
  tog: 'Tog',
  pære: 'Pære',
  ball: 'Ball',
  drage: 'Drage',
  gris: 'Gris',
  hus: 'Hus',
  jordbær: 'Jordbær',
  camping: 'Campingtelt',
  yoghurt: 'Yoghurt',
  ærfugl: 'Ærfugl',
  øgle: 'Øgle',
  quiz: 'Quiz',
  wok: 'Wok',
  xylofon: 'Xylofon',
  zebra: 'Zebra',
}

function IllustrationArt({ word }: { word: Word }) {
  switch (word) {
    case 'ape':
      return <><circle cx="32" cy="62" r="25" fill="#b97745"/><circle cx="128" cy="62" r="25" fill="#b97745"/><circle cx="80" cy="70" r="56" fill="#9a5d35"/><ellipse cx="80" cy="78" rx="39" ry="42" fill="#e8b985"/><circle cx="63" cy="62" r="5" fill="#173454"/><circle cx="97" cy="62" r="5" fill="#173454"/><ellipse cx="80" cy="81" rx="9" ry="7" fill="#754128"/><path d="M65 96q15 15 30 0" fill="none" stroke="#754128" strokeWidth="5" strokeLinecap="round"/></>
    case 'is':
      return <><path d="M52 66h57l-29 69z" fill="#d99a55" stroke="#a86631" strokeWidth="4"/><path d="m62 88 35 20M96 87l-28 22" stroke="#f3c788" strokeWidth="4"/><circle cx="61" cy="57" r="28" fill="#ff83a8"/><circle cx="96" cy="52" r="31" fill="#fff3cf"/><circle cx="82" cy="30" r="26" fill="#8bdac7"/><circle cx="105" cy="38" r="5" fill="#fff" opacity=".8"/></>
    case 'orm':
      return <><path d="M24 105c24 22 47 20 58 2 12-19-18-32-5-53 12-19 38-10 50 3" fill="none" stroke="#55ad68" strokeWidth="23" strokeLinecap="round"/><circle cx="128" cy="56" r="25" fill="#62bd73"/><circle cx="120" cy="49" r="4" fill="#173454"/><circle cx="138" cy="49" r="4" fill="#173454"/><path d="M123 65q7 6 14 0" fill="none" stroke="#28623c" strokeWidth="3" strokeLinecap="round"/></>
    case 'eple':
      return <><path d="M80 33c-3-13 2-23 13-30" fill="none" stroke="#68472b" strokeWidth="8" strokeLinecap="round"/><path d="M88 19c13-12 28-9 36 1-10 12-25 15-36-1z" fill="#5bae60"/><path d="M80 36c35-20 59 8 51 45-8 39-32 50-51 38-19 12-43 1-51-38-8-37 16-65 51-45z" fill="#ef5553" stroke="#ad3439" strokeWidth="5"/><path d="M49 56c5-10 13-15 23-17" fill="none" stroke="#ff9e8d" strokeWidth="7" strokeLinecap="round"/></>
    case 'ugle':
      return <><ellipse cx="80" cy="78" rx="51" ry="57" fill="#8d66d5"/><path d="M36 72 22 114l34-18M124 72l14 42-34-18" fill="#7350bc"/><circle cx="59" cy="62" r="24" fill="#fff4c7"/><circle cx="101" cy="62" r="24" fill="#fff4c7"/><circle cx="59" cy="63" r="8" fill="#173454"/><circle cx="101" cy="63" r="8" fill="#173454"/><path d="m80 72-11 9 11 8 11-8z" fill="#ffad32"/><path d="M62 108q18 13 36 0" fill="none" stroke="#5d3d9c" strokeWidth="5" strokeLinecap="round"/></>
    case 'ål':
      return <><path d="M20 103c24 26 65 25 75-3 8-24-28-35-15-60 9-17 33-17 53-4" fill="none" stroke="#309ba0" strokeWidth="22" strokeLinecap="round"/><circle cx="132" cy="36" r="5" fill="#173454"/><path d="M136 48q-7 5-14 0" fill="none" stroke="#176467" strokeWidth="3" strokeLinecap="round"/><path d="M34 111 18 130" stroke="#2c8589" strokeWidth="8" strokeLinecap="round"/></>
    case 'mus':
      return <><path d="M116 94c23 3 31 14 23 27" fill="none" stroke="#9b7592" strokeWidth="5" strokeLinecap="round"/><ellipse cx="76" cy="83" rx="52" ry="36" fill="#a989a3"/><circle cx="45" cy="53" r="18" fill="#a989a3"/><circle cx="45" cy="53" r="10" fill="#efbad5"/><path d="M28 82 10 91l19 8" fill="#a989a3"/><circle cx="24" cy="90" r="4" fill="#173454"/><circle cx="58" cy="77" r="5" fill="#173454"/><path d="M17 94 4 100M18 87 4 84" stroke="#654c62" strokeWidth="3" strokeLinecap="round"/><path d="M61 113v14M91 113v14" stroke="#795f76" strokeWidth="7" strokeLinecap="round"/></>
    case 'sol':
      return <><g stroke="#ffb62d" strokeWidth="9" strokeLinecap="round"><path d="M80 9v18M80 113v18M18 70H2M158 70h-16M35 25l13 14M125 25l-13 14M35 115l13-14M125 115l-13-14"/></g><circle cx="80" cy="70" r="42" fill="#ffd34d" stroke="#f4a51d" strokeWidth="5"/><circle cx="65" cy="63" r="4" fill="#80562b"/><circle cx="95" cy="63" r="4" fill="#80562b"/><path d="M63 81q17 16 34 0" fill="none" stroke="#80562b" strokeWidth="4" strokeLinecap="round"/></>
    case 'løve':
      return <><circle cx="80" cy="70" r="63" fill="#c97832"/><circle cx="80" cy="72" r="43" fill="#f2b95f"/><circle cx="55" cy="35" r="15" fill="#f2b95f"/><circle cx="105" cy="35" r="15" fill="#f2b95f"/><circle cx="64" cy="66" r="5" fill="#173454"/><circle cx="96" cy="66" r="5" fill="#173454"/><path d="m80 76-9 8 9 7 9-7z" fill="#7d4728"/><path d="M62 96q18 14 36 0" fill="none" stroke="#7d4728" strokeWidth="4" strokeLinecap="round"/><path d="M56 84 34 78M56 92 33 99M104 84l22-6M104 92l23 7" stroke="#7d4728" strokeWidth="3"/></>
    case 'fisk':
      return <><path d="m117 71 34-31v62z" fill="#38aebf" stroke="#237c91" strokeWidth="5"/><ellipse cx="73" cy="71" rx="55" ry="38" fill="#54c9d0" stroke="#237c91" strokeWidth="5"/><path d="M58 36 80 13l22 29M58 106l22 22 22-29" fill="#76dbe0" stroke="#237c91" strokeWidth="4"/><circle cx="43" cy="64" r="6" fill="#173454"/><path d="M24 80q12 8 23 0" fill="none" stroke="#237c91" strokeWidth="4" strokeLinecap="round"/><path d="M65 56h31M61 72h38M65 88h31" stroke="#fff" strokeWidth="4" opacity=".75"/></>
    case 'rev':
      return <><path d="m29 24 26 20 25-15 25 15 26-20-7 63c-5 34-31 47-44 47S41 121 36 87z" fill="#ed803d" stroke="#ad4a2a" strokeWidth="5"/><path d="m43 74 37 50 37-50c-6 34-23 50-37 50S49 108 43 74z" fill="#fff4df"/><circle cx="58" cy="72" r="5" fill="#173454"/><circle cx="102" cy="72" r="5" fill="#173454"/><path d="m80 101-9 7 9 7 9-7z" fill="#2a3040"/></>
    case 'nese':
      return <><path d="M52 20c36-11 66 7 69 37 1 10-4 19-2 27 2 7 16 14 14 24-2 11-17 13-29 7-10 15-25 21-45 17" fill="#f1b988" stroke="#9e603e" strokeWidth="5" strokeLinecap="round"/><path d="M120 83c-8 1-15 6-15 13 0 9 13 14 26 10" fill="#f1b988" stroke="#9e603e" strokeWidth="5" strokeLinecap="round"/><circle cx="102" cy="57" r="5" fill="#173454"/><path d="M101 122q10 7 19 0" fill="none" stroke="#9e603e" strokeWidth="4" strokeLinecap="round"/></>
    case 'vott':
      return <><path d="M55 132c-5-28-7-55-2-82 2-13 17-12 19 0V25c0-15 20-15 20 0v23c2-14 20-13 20 1v22c7-11 22-5 19 8-5 25-18 44-32 55z" fill="#eb668f" stroke="#a53662" strokeWidth="6" strokeLinejoin="round"/><path d="M57 111h51" stroke="#fff" strokeWidth="9"/><path d="M68 91c9-11 19-11 29 0" fill="none" stroke="#ffd5e2" strokeWidth="6" strokeLinecap="round"/></>
    case 'katt':
      return <><path d="M35 52 42 12l31 25h14l31-25 7 40c10 13 15 28 12 45-5 29-30 40-57 40S28 126 23 97c-3-17 2-32 12-45z" fill="#d6a56b" stroke="#93643e" strokeWidth="5"/><circle cx="58" cy="75" r="6" fill="#173454"/><circle cx="102" cy="75" r="6" fill="#173454"/><path d="m80 87-9 7 9 7 9-7z" fill="#e47b86"/><path d="M64 106q16 12 32 0M56 92l-34-7M56 101l-35 8M104 92l34-7M104 101l35 8" fill="none" stroke="#765237" strokeWidth="4" strokeLinecap="round"/></>
    case 'tog':
      return <><rect x="17" y="52" width="94" height="58" rx="9" fill="#3f9fd3" stroke="#1f668d" strokeWidth="5"/><rect x="89" y="26" width="32" height="84" rx="5" fill="#49b5d8" stroke="#1f668d" strokeWidth="5"/><rect x="96" y="37" width="18" height="21" rx="2" fill="#e6fbff"/><path d="M111 84h28l13 26h-41z" fill="#ef6358" stroke="#a53e3c" strokeWidth="5"/><path d="M28 52V30h25v22M20 77h91" stroke="#1f668d" strokeWidth="6"/><circle cx="48" cy="114" r="15" fill="#38485d"/><circle cx="116" cy="114" r="15" fill="#38485d"/><circle cx="48" cy="114" r="6" fill="#fff"/><circle cx="116" cy="114" r="6" fill="#fff"/></>
    case 'pære':
      return <><path d="M80 32c-3-13 2-23 13-30" fill="none" stroke="#68472b" strokeWidth="8" strokeLinecap="round"/><path d="M89 18c13-11 27-8 34 2-10 11-24 13-34-2z" fill="#55a95e"/><path d="M80 32c17 0 25 18 26 34 1 13 29 27 24 48-4 19-28 24-50 24s-46-5-50-24c-5-21 23-35 24-48 1-16 9-34 26-34z" fill="#b9d64b" stroke="#728f2d" strokeWidth="5"/><path d="M57 67c2-10 7-17 14-20" fill="none" stroke="#e4ee91" strokeWidth="7" strokeLinecap="round"/></>
    case 'ball':
      return <><circle cx="80" cy="70" r="59" fill="#ff735f" stroke="#b63e3a" strokeWidth="6"/><path d="M28 46c29 7 75 7 104 0M46 122c12-30 13-76 2-105M114 123c-12-31-13-77-2-106" fill="none" stroke="#fff4d7" strokeWidth="8" strokeLinecap="round"/></>
    case 'drage':
      return <><path d="m80 9 53 49-53 58-53-58z" fill="#9b69e3" stroke="#653da9" strokeWidth="5"/><path d="M80 9v107M27 58h106" stroke="#f4eaff" strokeWidth="5"/><path d="M80 116c16 5 1 12 17 17" fill="none" stroke="#653da9" strokeWidth="4" strokeLinecap="round"/><path d="m91 124 13-5-2 14zM99 134l14-3-7 12z" fill="#ff9b37"/></>
    case 'gris':
      return <><ellipse cx="80" cy="75" rx="60" ry="52" fill="#f29bb1" stroke="#ae526d" strokeWidth="5"/><path d="m35 43-10-27 31 17M125 43l10-27-31 17" fill="#f29bb1" stroke="#ae526d" strokeWidth="5" strokeLinejoin="round"/><circle cx="57" cy="64" r="6" fill="#173454"/><circle cx="103" cy="64" r="6" fill="#173454"/><ellipse cx="80" cy="89" rx="25" ry="19" fill="#e77f9b" stroke="#ae526d" strokeWidth="4"/><circle cx="70" cy="89" r="5" fill="#8c4560"/><circle cx="90" cy="89" r="5" fill="#8c4560"/><path d="M66 113q14 9 28 0" fill="none" stroke="#8c4560" strokeWidth="4" strokeLinecap="round"/></>
    case 'hus':
      return <><path d="m13 68 67-58 67 58" fill="#ef6b5d" stroke="#aa3b38" strokeWidth="7" strokeLinejoin="round"/><path d="M27 62h106v72H27z" fill="#ffd979" stroke="#b98334" strokeWidth="5"/><rect x="63" y="88" width="34" height="46" rx="3" fill="#5c9dce"/><rect x="37" y="77" width="20" height="22" fill="#e8f8ff" stroke="#5c9dce" strokeWidth="4"/><rect x="104" y="77" width="20" height="22" fill="#e8f8ff" stroke="#5c9dce" strokeWidth="4"/><circle cx="89" cy="111" r="3" fill="#fff"/></>
    case 'jordbær':
      return <><path d="M80 32C39 17 21 46 31 83c10 35 37 52 49 55 12-3 39-20 49-55 10-37-8-66-49-51z" fill="#ef4f5b" stroke="#a62f42" strokeWidth="5"/><path d="M80 35c-21-2-31-12-33-25 13-2 24 4 33 14 9-10 20-16 33-14-2 13-12 23-33 25z" fill="#4fa75e"/><g fill="#ffd66b"><circle cx="57" cy="65" r="4"/><circle cx="84" cy="57" r="4"/><circle cx="105" cy="72" r="4"/><circle cx="50" cy="91" r="4"/><circle cx="79" cy="84" r="4"/><circle cx="105" cy="99" r="4"/><circle cx="73" cy="112" r="4"/></g></>
    case 'camping':
      return <><path d="M13 124 80 16l67 108z" fill="#59b98a" stroke="#2f765d" strokeWidth="6" strokeLinejoin="round"/><path d="m80 16 19 108H61z" fill="#f2c15e" stroke="#9b6c31" strokeWidth="5"/><path d="M80 70v54" stroke="#9b6c31" strokeWidth="5"/><path d="M7 124h146" stroke="#5a6f55" strokeWidth="7" strokeLinecap="round"/><circle cx="125" cy="32" r="12" fill="#ffd45d"/></>
    case 'yoghurt':
      return <><path d="M40 37h80l-10 93H50z" fill="#f8f4e9" stroke="#5a83a6" strokeWidth="5"/><ellipse cx="80" cy="37" rx="40" ry="13" fill="#8ad2e0" stroke="#5a83a6" strokeWidth="5"/><path d="M63 73c11-15 23-15 34 0-4 17-10 29-17 36-7-7-13-19-17-36z" fill="#ee5871"/><path d="M105 53 129 8" stroke="#9aa9b5" strokeWidth="7" strokeLinecap="round"/><ellipse cx="132" cy="10" rx="10" ry="17" fill="#dce4e8" transform="rotate(28 132 10)"/></>
    case 'ærfugl':
      return <><ellipse cx="79" cy="84" rx="61" ry="35" fill="#735c50" stroke="#453831" strokeWidth="5"/><circle cx="116" cy="51" r="29" fill="#efe7d8" stroke="#453831" strokeWidth="5"/><path d="m139 49 18 9-18 10z" fill="#e7a23d"/><circle cx="123" cy="45" r="5" fill="#173454"/><path d="M30 84c19-15 44-15 65 0-16 23-42 28-65 0z" fill="#a18a7e"/><path d="M54 117 43 132M91 117l10 15" stroke="#e7a23d" strokeWidth="5" strokeLinecap="round"/></>
    case 'øgle':
      return <><path d="M25 78c35-34 72-31 95 2 11 16 18 30 35 32" fill="none" stroke="#55ad68" strokeWidth="18" strokeLinecap="round"/><ellipse cx="81" cy="77" rx="47" ry="29" fill="#62bd73" stroke="#2e7944" strokeWidth="5"/><circle cx="119" cy="66" r="17" fill="#62bd73"/><circle cx="124" cy="61" r="4" fill="#173454"/><path d="M54 95 37 119M73 101l-5 28M92 98l16 24M105 91l26 12" stroke="#2e7944" strokeWidth="7" strokeLinecap="round"/></>
    case 'quiz':
      return <><rect x="27" y="21" width="106" height="101" rx="14" fill="#fff" stroke="#7951ca" strokeWidth="6"/><rect x="42" y="8" width="76" height="25" rx="10" fill="#9b69e3"/><path d="M66 59c2-14 27-17 31-3 5 18-18 17-18 32" fill="none" stroke="#7951ca" strokeWidth="9" strokeLinecap="round"/><circle cx="79" cy="105" r="6" fill="#7951ca"/><circle cx="45" cy="48" r="5" fill="#ffb13c"/><circle cx="115" cy="98" r="5" fill="#35b8c6"/></>
    case 'wok':
      return <><path d="M23 53h113c-3 44-25 68-56 68S26 97 23 53z" fill="#4a5d70" stroke="#263746" strokeWidth="6"/><path d="M136 60 158 39" stroke="#263746" strokeWidth="10" strokeLinecap="round"/><path d="M55 121 46 136M105 121l9 15" stroke="#263746" strokeWidth="7" strokeLinecap="round"/><path d="M55 41c-11-12 6-17-3-29M82 41c-11-12 6-17-3-29M109 41c-11-12 6-17-3-29" fill="none" stroke="#f39b45" strokeWidth="6" strokeLinecap="round"/></>
    case 'xylofon':
      return <><g transform="rotate(-8 80 78)"><rect x="21" y="30" width="118" height="18" rx="5" fill="#ef5d67"/><rect x="27" y="51" width="106" height="18" rx="5" fill="#f2a33d"/><rect x="34" y="72" width="92" height="18" rx="5" fill="#f0d34a"/><rect x="41" y="93" width="78" height="18" rx="5" fill="#49b878"/><rect x="48" y="114" width="64" height="18" rx="5" fill="#4a9ed2"/></g><path d="M32 17 124 126M128 17 36 126" stroke="#73533d" strokeWidth="6" strokeLinecap="round"/><circle cx="29" cy="14" r="10" fill="#8c69d5"/><circle cx="131" cy="14" r="10" fill="#8c69d5"/></>
    case 'zebra':
      return <><path d="M35 108c-9-29-4-61 18-79 21-18 57-16 72 9 14 24 6 57-6 81H46z" fill="#fff" stroke="#273746" strokeWidth="6"/><path d="M48 37 71 65M75 24l20 37M104 29 84 78M123 45 99 89M38 66l27 25M121 77l-29 39M50 103l12 16" stroke="#273746" strokeWidth="9"/><path d="m50 32-18-20 32 8M116 34l15-23 3 36" fill="#fff" stroke="#273746" strokeWidth="6" strokeLinejoin="round"/><circle cx="64" cy="60" r="5" fill="#173454"/><circle cx="105" cy="60" r="5" fill="#173454"/><ellipse cx="82" cy="94" rx="22" ry="16" fill="#d8c6bc" stroke="#273746" strokeWidth="4"/><circle cx="74" cy="94" r="3" fill="#273746"/><circle cx="90" cy="94" r="3" fill="#273746"/></>
  }
}

interface LetterIllustrationProps {
  word: Word
  decorative?: boolean
}

export function LetterIllustration({ word, decorative = false }: LetterIllustrationProps) {
  const accessibilityProps = decorative
    ? { 'aria-hidden': true as const }
    : { role: 'img', 'aria-label': ILLUSTRATION_LABELS[word] }

  return (
    <svg className="letter-illustration" viewBox="0 0 160 140" {...accessibilityProps}>
      <IllustrationArt word={word} />
    </svg>
  )
}
