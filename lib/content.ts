import type { Locale } from "./resume";
import { guideKeys } from "./copy";

type Article = {title:string; intro:string; sections:[string,string][]};
type GuideKey = typeof guideKeys[number];
type ContentKey = "help"|"about"|"contact"|"privacy"|"terms";
export const articles:Record<Locale,Record<ContentKey|GuideKey,Article>> = {
  en:{
    help:{title:"Help Center",intro:"Answers for building, saving and sharing your resume.",sections:[
      ["How do I start?","Open the builder, create a new resume and fill in your personal information. Expand each section as needed. Blank sections are omitted from the document."],
      ["How do I reorder sections?","Drag a section by its grip or use its Move up and Move down buttons. These buttons work with a keyboard and on touchscreens."],
      ["What files can I import?","My Resumes imports Civora Resume V1 JSON backups. For the ATS checker, copy text from an existing PDF or Word resume and paste it in. Keep a JSON backup if you switch browsers or devices."],
      ["Which file should I download?","PDF preserves the A4 layout and selectable text. DOCX opens for editing in Word or a compatible editor and pagination can vary with the fonts available there. Use the format the employer requests."],
      ["Where is my resume saved?","Drafts are saved in this browser. In My Resumes, you can download backups, restore the previous save if available, or delete drafts and recovery data. Browser privacy settings or clearing site data can remove drafts."],
      ["How does the ATS score work?","The checker awards points for contact details, headings, experience, education and skills, readability, and optional job keywords. It normalizes the score across applicable checks. Individual recruiting systems can behave differently."],
    ]},
    about:{title:"About Civora Resume",intro:"A free resume workspace for job seekers around the world.",sections:[
      ["Built for the application process","Choose a layout, write your resume and download it in the format the employer requests. Use the checker to identify missing details and relevant job terms."],
      ["You control your content","Civora Resume V1 uses rules to provide feedback. It does not generate qualifications or submit applications. Your work stays in your browser until you choose to download or share it."],
    ]},
    contact:{title:"Contact",intro:"Send feedback or report a problem to the project maintainer.",sections:[
      ["For technical feedback","Include your browser, device, interface language and the steps that reproduced the issue. Use sample text instead of personal resume information."],
    ]},
    privacy:{title:"Privacy Policy",intro:"Civora Resume stores resume data locally in V1.",sections:[
      ["Resume data","Drafts and one previous save are stored in your browser’s local storage. The editor, job-description checker and export tools process data on your device. The checker does not save pasted text or job descriptions."],
      ["Cookies, ads and hosting","This site shows ads from Google AdSense. Google and its partners may use cookies or similar technology to show ads based on your visits to this and other websites. You can turn off personalised ads in Google's Ad Settings. Civora Resume does not set its own analytics cookies. The hosting provider may process routine connection information when it serves the site. Drafts and job descriptions are never included in page URLs or network requests."],
      ["Your controls","Use My Resumes to download or delete your drafts. Deleting a draft also clears the previous saved copy. Delete all local data clears the workspace and recovery data. Your browser’s site-data controls can also clear local storage."],
      ["Downloaded files","Files saved to your device or shared with other services are controlled separately. Deleting a draft inside Civora Resume does not remove those files."],
    ]},
    terms:{title:"Terms of Use",intro:"Civora Resume is a free tool for preparing resumes and reviewing their content.",sections:[
      ["Your documents","You are responsible for the accuracy and content of your resume and for backing up files you want to keep. Follow each employer’s instructions for format and required information."],
      ["Feedback and availability","ATS feedback is heuristic and does not guarantee parsing, ranking or a hiring outcome. Features may change as the site is maintained."],
    ]},
    "write-a-resume":{title:"How to write a clear resume",intro:"Start with the role you want and select evidence that shows you can do the work.",sections:[
      ["Start with the essentials","Use your name, professional email, phone and city or region. Add a portfolio or LinkedIn link if it helps the recruiter evaluate the work."],
      ["Write specific experience bullets","Describe what you did, how you did it and the result. Include scope, frequency or measurable outcomes only when you can verify them."],
      ["Check the final file","Open the exported PDF, select a few lines and check page breaks. Use a recognizable filename and submit the format requested in the vacancy."],
    ]},
    "international-resume-guide":{title:"Tailor your resume for international opportunities",intro:"Adapt your resume to the role, employer and location.",sections:[
      ["Follow the job listing","Use the requested application language and format. Keep qualification names accurate and dates consistent."],
      ["Choose relevant contact details","Include an email address, phone number with the appropriate country code, and city or region. Follow the employer’s instructions on photographs and personal information."],
      ["Highlight relevant experience","List relevant certificates, languages and experience. Place education or internships earlier when they are most relevant to the role."],
    ]},
    "ats-keywords":{title:"Using ATS keywords honestly",intro:"Make the connection between a vacancy and the experience you already have.",sections:[
      ["Identify role-specific terms","Look for required skills, tools, methods and credentials in the job description. Terms repeated in the role requirements can help you choose what to emphasize."],
      ["Put the words in context","Use an accurate term in a skill list or describe how you used it in an experience bullet. Include the full term and abbreviation where helpful."],
      ["Keep it easy to read","Use standard headings, ordinary text and clear dates. Review the score breakdown and prioritize changes that also make sense to a person reading the resume."],
    ]},
    "fresh-graduate-resume":{title:"How to write a fresh graduate resume",intro:"Turn your studies, internship and campus work into a one-page resume that shows employers what you can already do.",sections:[
      ["Keep it to one page","Most fresh graduate resumes fit on one A4 page. Lead with the details an employer checks first: your name, contact details, the role you want and your qualification."],
      ["Put education near the top","List your degree or diploma, institution and graduation date. Add your CGPA if the vacancy asks for it or if it supports your application, plus a final-year project that relates to the role."],
      ["Treat your internship like a job","Write two to four bullets for your internship. Say what you worked on, which tools you used and what changed because of your work."],
      ["Use campus and part-time work","Club roles, volunteering, competitions and part-time jobs show responsibility and teamwork. Choose the ones that match the skills in the job listing."],
      ["Start from a clean template","A simple layout with standard headings is easier for recruiters and applicant tracking systems to read. Check the result with the ATS checker before you apply."],
    ]},
    "resume-without-experience":{title:"How to write a resume with no work experience",intro:"No full-time job yet is not a blank page. Show projects, training and responsibilities that prove you can learn and deliver.",sections:[
      ["Lead with a short summary","Write two or three lines on the role you want, your main skills and what you are ready to do. Keep it specific to the vacancy."],
      ["Show projects as experience","Coursework, final-year projects, personal projects and freelance tasks count. Give each one a title, your role, the tools you used and the outcome."],
      ["Add training and certificates","Short courses and certificates show initiative. List the provider and the year, and keep only the ones relevant to the role."],
      ["Include responsibilities outside work","Helping run a family business, organising events or volunteering shows reliability. Describe what you were responsible for in plain words."],
      ["Stay honest","Describe what you actually did and at what level. Employers check references and ask about details at interview, so every line should be easy to explain."],
    ]},
    "resume-summary-examples":{title:"How to write a resume summary or career objective",intro:"A good summary tells the recruiter in two or three lines who you are, what you can do and which role you are after.",sections:[
      ["Summary or objective?","A summary highlights the experience and skills you already have. A career objective states the role you are aiming for and suits fresh graduates or people changing careers."],
      ["Use a simple formula","Start with your field or qualification, add two relevant strengths, then name the role you want. Remove words that could describe anyone, such as hardworking or passionate, unless you back them up."],
      ["Example for a fresh graduate","Accounting graduate with internship experience in accounts payable and bank reconciliation. Comfortable with Excel and accounting software, and looking for a junior accounts role."],
      ["Example for an experienced candidate","Operations executive with five years in warehouse planning and inventory control. Experienced in leading small teams and improving stock accuracy, seeking a supervisor role."],
      ["Tailor it for each application","Change the role title and strengths to match the job listing. Keep it short enough to read in a few seconds."],
    ]},
    "resume-skills":{title:"Which skills to put on your resume",intro:"Choose skills that match the job listing and that you can prove with examples elsewhere in your resume.",sections:[
      ["Separate hard and soft skills","Hard skills are tools, methods and qualifications, such as Excel, AutoCAD or a forklift licence. Soft skills are ways of working, such as communication and teamwork."],
      ["Start from the vacancy","Underline the skills named in the job listing. Include the ones you genuinely have, using the same wording where it is accurate."],
      ["Show skills in your experience","A skill is more convincing when a bullet shows you using it. For example, mention the report you built in Excel rather than only listing Excel."],
      ["List your languages","State the languages you speak and write, with a plain level such as fluent, good or basic. Many roles value more than one language."],
      ["Keep the list short","Eight to twelve relevant skills is usually enough. Remove outdated tools and skills you would not be comfortable using at work tomorrow."],
    ]},
    "cover-letter":{title:"How to write a cover letter",intro:"A short cover letter explains why you want this role and links your strongest evidence to what the employer needs.",sections:[
      ["Keep it to three short paragraphs","Open with the role you are applying for and where you saw it. Use the middle paragraph for your best evidence, and close by saying you would welcome an interview."],
      ["Address a real person when you can","Use the hiring manager's name if the listing or company page gives it. Otherwise a polite general greeting is fine."],
      ["Match the job listing","Pick two requirements from the vacancy and show how you meet each one with a specific example."],
      ["Do not repeat your resume","The resume lists what you have done. The letter explains why it matters for this employer and this role."],
      ["Check before you send","Proofread names, dates and the company name. Save it as a PDF unless the employer asks for another format, and use a clear filename."],
    ]},
  },
  ms:{
    help:{title:"Pusat Bantuan",intro:"Jawapan untuk membina, menyimpan dan berkongsi resume.",sections:[
      ["Bagaimana hendak bermula?","Buka pembina, cipta resume baharu dan isi maklumat peribadi. Buka bahagian yang anda perlukan. Bahagian kosong tidak dimasukkan ke dalam dokumen."],
      ["Bagaimana hendak menyusun bahagian?","Seret bahagian menggunakan pemegang atau gunakan butang Alih ke atas dan Alih ke bawah. Butang ini boleh digunakan dengan papan kekunci dan skrin sentuh."],
      ["Fail apakah yang boleh diimport?","Resume Saya menerima sandaran JSON Civora Resume V1. Untuk semakan ATS, salin teks daripada PDF atau Word dan tampalkannya. Simpan sandaran JSON jika anda bertukar pelayar atau peranti."],
      ["Fail manakah patut saya muat turun?","PDF mengekalkan susun atur A4 dan teks yang boleh dipilih. DOCX boleh diedit dalam Word atau aplikasi serasi. Pembahagian halaman bergantung pada fon yang tersedia. Ikut format yang diminta majikan."],
      ["Di manakah resume saya disimpan?","Draf disimpan dalam pelayar ini. Di Resume Saya, anda boleh memuat turun sandaran, memulihkan versi terdahulu jika tersedia, atau memadam data. Tetapan privasi pelayar atau pemadaman data laman boleh membuang draf."],
      ["Bagaimana skor ATS dikira?","Semakan memberi mata untuk maklumat hubungan, tajuk bahagian, pengalaman, pendidikan dan kemahiran, kebolehbacaan serta kata kunci pilihan. Skor dinormalkan mengikut kategori yang dinilai. Sistem pengambilan pekerja mungkin berfungsi secara berbeza."],
    ]},
    about:{title:"Tentang Civora Resume",intro:"Ruang kerja resume percuma untuk pencari kerja di seluruh dunia.",sections:[
      ["Dibina untuk permohonan kerja","Pilih susun atur, tulis resume dan muat turun dalam format yang diminta majikan. Semakan membantu mengenal pasti maklumat yang kurang dan istilah yang relevan."],
      ["Anda mengawal kandungan","Civora Resume V1 menggunakan peraturan untuk memberi maklum balas. Ia tidak menjana kelayakan atau menghantar permohonan. Kerja anda kekal dalam pelayar sehingga anda memuat turun atau berkongsinya."],
    ]},
    contact:{title:"Hubungi",intro:"Berikan maklum balas atau laporkan masalah kepada penyelenggara projek.",sections:[
      ["Untuk maklum balas teknikal","Sertakan pelayar, peranti, bahasa antara muka dan langkah untuk mengulangi masalah. Gunakan teks contoh sebagai ganti maklumat peribadi resume."],
    ]},
    privacy:{title:"Dasar Privasi",intro:"Civora Resume menyimpan data resume secara setempat dalam V1.",sections:[
      ["Data resume","Draf dan satu versi terdahulu disimpan dalam storan setempat pelayar. Editor, semakan huraian kerja dan eksport memproses data pada peranti anda. Teks yang ditampal dan huraian kerja tidak disimpan oleh alat semakan."],
      ["Kuki, iklan dan pengehosan","Laman ini memaparkan iklan daripada Google AdSense. Google dan rakan kongsinya mungkin menggunakan kuki atau teknologi serupa untuk memaparkan iklan berdasarkan lawatan anda ke laman ini dan laman lain. Anda boleh mematikan iklan yang diperibadikan dalam Tetapan Iklan Google. Civora Resume tidak menetapkan kuki analitiknya sendiri. Penyedia pengehosan mungkin memproses maklumat sambungan biasa semasa memaparkan laman. Draf dan huraian kerja tidak dihantar melalui URL atau permintaan rangkaian."],
      ["Kawalan anda","Gunakan Resume Saya untuk memuat turun atau memadam draf. Pemadaman draf turut memadam versi terdahulu. Pilihan Padam semua data setempat membersihkan ruang kerja dan data pemulihan. Anda juga boleh memadam storan melalui tetapan pelayar."],
      ["Fail dimuat turun","Fail pada peranti atau yang dikongsi dengan perkhidmatan lain dikawal secara berasingan. Memadam draf di Civora Resume tidak memadam fail tersebut."],
    ]},
    terms:{title:"Terma Penggunaan",intro:"Civora Resume ialah alat percuma untuk menyediakan resume dan menyemak kandungannya.",sections:[
      ["Dokumen anda","Anda bertanggungjawab terhadap ketepatan kandungan resume dan penyimpanan sandaran. Ikut arahan majikan berkenaan format dan maklumat yang diperlukan."],
      ["Maklum balas dan ketersediaan","Maklum balas ATS ialah penilaian heuristik dan tidak menjamin pembacaan, kedudukan atau keputusan pengambilan pekerja. Fungsi laman boleh berubah semasa penyelenggaraan."],
    ]},
    "write-a-resume":{title:"Cara menulis resume yang jelas",intro:"Mulakan dengan jawatan sasaran dan pilih bukti yang menunjukkan kebolehan anda.",sections:[
      ["Mulakan dengan maklumat asas","Gunakan nama, e-mel profesional, nombor telefon dan bandar atau negeri. Tambah pautan portfolio atau LinkedIn jika membantu penilaian kerja anda."],
      ["Tulis pengalaman yang khusus","Nyatakan perkara yang anda lakukan, cara melakukannya dan hasilnya. Masukkan skop, kekerapan atau ukuran hasil hanya jika maklumat itu boleh disahkan."],
      ["Semak fail akhir","Buka PDF yang dieksport, pilih beberapa baris teks dan semak pemisah halaman. Gunakan nama fail yang jelas dan ikut format yang diminta dalam iklan kerja."],
    ]},
    "international-resume-guide":{title:"Sesuaikan resume untuk peluang antarabangsa",intro:"Sesuaikan resume dengan jawatan, majikan dan lokasi.",sections:[
      ["Ikut arahan iklan kerja","Gunakan bahasa dan format permohonan yang diminta. Pastikan nama kelayakan tepat dan format tarikh konsisten."],
      ["Pilih butiran hubungan yang sesuai","Sertakan alamat e-mel, nombor telefon dengan kod negara yang sesuai, serta bandar atau wilayah. Ikuti arahan majikan mengenai gambar dan maklumat peribadi."],
      ["Tonjolkan pengalaman yang relevan","Senaraikan sijil, bahasa dan pengalaman yang berkaitan. Letakkan pendidikan atau latihan industri lebih awal apabila relevan dengan jawatan."],
    ]},
    "ats-keywords":{title:"Gunakan kata kunci ATS secara tepat",intro:"Terangkan kaitan antara kekosongan jawatan dengan pengalaman sebenar anda.",sections:[
      ["Kenal pasti istilah khusus jawatan","Cari kemahiran, alat, kaedah dan kelayakan yang diminta. Istilah yang berulang dalam syarat jawatan boleh membantu menentukan perkara yang wajar diketengahkan."],
      ["Gunakan dalam konteks sebenar","Masukkan istilah yang tepat dalam senarai kemahiran atau terangkan penggunaannya dalam pengalaman. Gunakan nama penuh dan singkatan jika membantu."],
      ["Pastikan mudah dibaca","Gunakan tajuk lazim, teks biasa dan tarikh yang jelas. Semak pecahan skor dan utamakan perubahan yang membantu orang yang membaca resume."],
    ]},
    "fresh-graduate-resume":{title:"Cara tulis resume fresh graduate",intro:"Jadikan pengajian, latihan industri dan aktiviti kampus sebagai resume satu muka surat yang menunjukkan kebolehan anda kepada majikan.",sections:[
      ["Hadkan kepada satu muka surat","Kebanyakan resume fresh graduate muat dalam satu halaman A4. Letakkan dahulu maklumat yang majikan semak awal: nama, butiran hubungan, jawatan yang dipohon dan kelayakan anda."],
      ["Letak pendidikan di bahagian atas","Senaraikan ijazah atau diploma, nama institusi dan tarikh tamat pengajian. Tambah CGPA jika diminta dalam iklan atau jika ia menyokong permohonan, serta projek tahun akhir yang berkaitan dengan jawatan."],
      ["Tulis latihan industri seperti pengalaman kerja","Tulis dua hingga empat poin untuk latihan industri. Nyatakan tugasan, alat yang digunakan dan perubahan yang terhasil daripada kerja anda."],
      ["Gunakan aktiviti kampus dan kerja sambilan","Jawatan dalam kelab, kerja sukarela, pertandingan dan kerja sambilan menunjukkan tanggungjawab dan kerja berpasukan. Pilih yang sepadan dengan kemahiran dalam iklan kerja."],
      ["Mula dengan templat yang kemas","Susun atur ringkas dengan tajuk lazim lebih mudah dibaca oleh perekrut dan sistem ATS. Semak hasilnya dengan Semakan ATS sebelum memohon."],
    ]},
    "resume-without-experience":{title:"Cara tulis resume tanpa pengalaman kerja",intro:"Belum ada kerja tetap bukan bermakna resume kosong. Tunjukkan projek, latihan dan tanggungjawab yang membuktikan anda boleh belajar dan menyiapkan kerja.",sections:[
      ["Mulakan dengan ringkasan pendek","Tulis dua atau tiga baris tentang jawatan yang anda mahu, kemahiran utama dan perkara yang anda sedia lakukan. Pastikan ia khusus untuk jawatan tersebut."],
      ["Tunjukkan projek sebagai pengalaman","Kerja kursus, projek tahun akhir, projek peribadi dan kerja bebas juga dikira. Beri setiap satu tajuk, peranan anda, alat yang digunakan dan hasilnya."],
      ["Tambah latihan dan sijil","Kursus pendek dan sijil menunjukkan inisiatif. Senaraikan penganjur dan tahun, dan simpan yang berkaitan dengan jawatan sahaja."],
      ["Masukkan tanggungjawab di luar kerja","Membantu perniagaan keluarga, menguruskan program atau kerja sukarela menunjukkan anda boleh diharap. Terangkan tanggungjawab anda dengan bahasa yang mudah."],
      ["Kekal jujur","Terangkan perkara yang benar-benar anda lakukan dan pada tahap mana. Majikan menyemak rujukan dan bertanya butiran semasa temu duga, jadi setiap baris perlu mudah diterangkan."],
    ]},
    "resume-summary-examples":{title:"Cara tulis ringkasan resume dan objektif kerjaya",intro:"Ringkasan yang baik memberitahu perekrut dalam dua atau tiga baris siapa anda, apa yang anda boleh lakukan dan jawatan yang anda sasarkan.",sections:[
      ["Ringkasan atau objektif kerjaya?","Ringkasan menonjolkan pengalaman dan kemahiran yang sudah ada. Objektif kerjaya menyatakan jawatan yang disasarkan dan sesuai untuk fresh graduate atau mereka yang bertukar bidang."],
      ["Guna formula mudah","Mulakan dengan bidang atau kelayakan, tambah dua kekuatan yang berkaitan, kemudian nyatakan jawatan yang anda mahu. Buang perkataan umum seperti rajin atau bersemangat kecuali anda boleh membuktikannya."],
      ["Contoh untuk fresh graduate","Graduan perakaunan dengan pengalaman latihan industri dalam akaun belum bayar dan penyesuaian bank. Mahir menggunakan Excel dan perisian perakaunan, dan mencari jawatan eksekutif akaun junior."],
      ["Contoh untuk calon berpengalaman","Eksekutif operasi dengan lima tahun pengalaman dalam perancangan gudang dan kawalan inventori. Berpengalaman mengetuai pasukan kecil dan meningkatkan ketepatan stok, mencari jawatan penyelia."],
      ["Ubah suai untuk setiap permohonan","Tukar nama jawatan dan kekuatan supaya sepadan dengan iklan kerja. Pastikan ia cukup pendek untuk dibaca dalam beberapa saat."],
    ]},
    "resume-skills":{title:"Kemahiran yang patut dimasukkan dalam resume",intro:"Pilih kemahiran yang sepadan dengan iklan kerja dan yang boleh anda buktikan dengan contoh di bahagian lain resume.",sections:[
      ["Asingkan kemahiran teknikal dan insaniah","Kemahiran teknikal ialah alat, kaedah dan kelayakan seperti Excel, AutoCAD atau lesen forklift. Kemahiran insaniah ialah cara anda bekerja, seperti komunikasi dan kerja berpasukan."],
      ["Mulakan daripada iklan kerja","Tandakan kemahiran yang disebut dalam iklan. Masukkan yang benar-benar anda miliki, dengan perkataan yang sama jika ia tepat."],
      ["Tunjukkan kemahiran dalam pengalaman","Kemahiran lebih meyakinkan apabila ada poin yang menunjukkan anda menggunakannya. Contohnya, sebut laporan yang anda sediakan dalam Excel, bukan sekadar menyenaraikan Excel."],
      ["Senaraikan bahasa","Nyatakan bahasa yang anda tutur dan tulis, dengan tahap mudah seperti fasih, baik atau asas. Banyak jawatan menghargai kebolehan lebih daripada satu bahasa."],
      ["Pastikan senarai ringkas","Lapan hingga dua belas kemahiran yang berkaitan biasanya mencukupi. Buang alat yang sudah lapuk dan kemahiran yang anda tidak yakin untuk gunakan di tempat kerja esok."],
    ]},
    "cover-letter":{title:"Cara tulis surat iringan (cover letter)",intro:"Surat iringan yang ringkas menerangkan sebab anda mahukan jawatan ini dan mengaitkan bukti terkuat anda dengan keperluan majikan.",sections:[
      ["Hadkan kepada tiga perenggan pendek","Mulakan dengan jawatan yang dipohon dan tempat anda melihat iklannya. Gunakan perenggan tengah untuk bukti terbaik anda, dan tutup dengan menyatakan anda berminat untuk ditemu duga."],
      ["Tujukan kepada orang sebenar jika boleh","Gunakan nama pengurus pengambilan jika iklan atau laman syarikat menyebutnya. Jika tidak, ucapan umum yang sopan sudah memadai."],
      ["Padankan dengan iklan kerja","Pilih dua syarat daripada iklan dan tunjukkan cara anda memenuhi setiap satu dengan contoh yang khusus."],
      ["Jangan ulang resume","Resume menyenaraikan perkara yang telah anda lakukan. Surat iringan menerangkan kepentingannya untuk majikan dan jawatan ini."],
      ["Semak sebelum menghantar","Semak ejaan nama, tarikh dan nama syarikat. Simpan sebagai PDF kecuali majikan meminta format lain, dan gunakan nama fail yang jelas."],
    ]},
  },
};
