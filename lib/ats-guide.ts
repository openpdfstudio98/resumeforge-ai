import type { Locale } from "./resume";

export const atsGuide = {
  en: {
    title:"Free ATS Resume Checker",
    description:"Check your resume for free. See whether it has the sections an applicant tracking system expects and which job-description keywords are missing. Runs in your browser.",
    heading:"How the ATS resume checker works",
    steps:[
      "Pick a resume you made in Civora Resume, or paste your resume as plain text.",
      "Paste the job description if you have one. It is optional, but it lets the checker compare keywords.",
      "Press Check to get a score out of 100, tips for each part and a list of missing keywords.",
    ],
    checksHeading:"What it checks",
    checks:[
      ["Contact","A valid email and a phone number near the top."],
      ["Section headings","Familiar headings such as Summary, Experience, Education and Skills."],
      ["Experience","Role titles, date ranges and a description of the work."],
      ["Education & skills","An education section and specific skills."],
      ["Readability","Short lines and no decorative symbols that parsers can misread."],
      ["Job keywords","Which of the most frequent words in the job description already appear in your resume."],
    ],
    faqHeading:"Questions",
    faq:[
      ["Is the ATS checker free?","Yes. There is no account and no payment, and you can check as many versions as you like."],
      ["Is my resume uploaded?","No. The check runs in your browser and the text stays on your device."],
      ["Does a high score guarantee an interview?","No. The score is writing feedback based on common ATS conventions. It does not predict how a particular employer's system or recruiter will rank you."],
    ],
    guide:"Read the guide to using ATS keywords honestly",
  },
  ms: {
    title:"Semakan Resume ATS Percuma",
    description:"Semak resume anda secara percuma. Lihat sama ada resume ada bahagian yang dijangka oleh sistem ATS dan kata kunci huraian kerja yang tiada. Berjalan dalam pelayar anda.",
    heading:"Cara semakan resume ATS berfungsi",
    steps:[
      "Pilih resume yang anda bina dalam Civora Resume, atau tampal resume anda sebagai teks biasa.",
      "Tampal huraian kerja jika ada. Ia pilihan, tetapi membolehkan semakan membandingkan kata kunci.",
      "Tekan Semak untuk mendapat skor daripada 100, tip bagi setiap bahagian dan senarai kata kunci yang tiada.",
    ],
    checksHeading:"Apa yang disemak",
    checks:[
      ["Maklumat hubungan","E-mel yang sah dan nombor telefon di bahagian atas."],
      ["Tajuk bahagian","Tajuk lazim seperti Ringkasan, Pengalaman, Pendidikan dan Kemahiran."],
      ["Pengalaman","Jawatan, tempoh dan penerangan kerja."],
      ["Pendidikan & kemahiran","Bahagian pendidikan dan kemahiran yang khusus."],
      ["Kebolehbacaan","Baris ringkas tanpa simbol hiasan yang mungkin tersalah baca."],
      ["Kata kunci kerja","Perkataan paling kerap dalam huraian kerja yang sudah ada dalam resume anda."],
    ],
    faqHeading:"Soalan lazim",
    faq:[
      ["Adakah semakan ATS ini percuma?","Ya. Tiada akaun dan tiada bayaran, dan anda boleh menyemak seberapa banyak versi."],
      ["Adakah resume saya dimuat naik?","Tidak. Semakan berjalan dalam pelayar anda dan teks kekal pada peranti anda."],
      ["Adakah skor tinggi menjamin temu duga?","Tidak. Skor ini ialah maklum balas penulisan berdasarkan amalan ATS yang lazim. Ia tidak meramal cara sistem atau perekrut majikan tertentu menilai anda."],
    ],
    guide:"Baca panduan menggunakan kata kunci ATS secara tepat",
  },
} satisfies Record<Locale,unknown>;

export const sisterSites = {
  en:{label:"More free tools",links:[["OpenPDF Studio","https://www.openpdfstudio.com/"],["Image Tools Studio","https://image.openpdfstudio.com/"],["Kira Cepat","https://kira.openpdfstudio.com/"]]},
  ms:{label:"Alat percuma lain",links:[["OpenPDF Studio","https://www.openpdfstudio.com/ms/gabung-pdf"],["Image Tools Studio","https://image.openpdfstudio.com/"],["Kira Cepat","https://kira.openpdfstudio.com/"]]},
} satisfies Record<Locale,{label:string;links:[string,string][]}>;
