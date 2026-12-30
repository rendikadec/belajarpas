
        // --- 1. Data 8 Pertanyaan Kuis VAK ---
        const quizData = [
            {
                q: "Saat kamu baru pertama kali merakit barang baru (misalnya meja atau mainan), apa yang paling sering kamu lakukan?",
                options: [
                    { type: "V", text: "Melihat gambar petunjuk atau diagram langkah demi langkah dengan saksama." },
                    { type: "A", text: "Meminta seseorang membacakan instruksinya atau menonton video dengan penjelasan suara." },
                    { type: "K", text: "Langsung memegang komponennya dan mencoba merakit sambil merasakan cocok tidaknya." }
                ]
            },
            {
                q: "Ketika mengingat nomor telepon atau kode penting, cara apa yang paling cepat menempel di kepalamu?",
                options: [
                    { type: "V", text: "Membayangkan bentuk dan urutan angkanya tertulis di layar atau kertas." },
                    { type: "A", text: "Mengucapkannya berulang-ulang dengan ritme tertentu sampai terdengar akrab." },
                    { type: "K", text: "Menuliskannya di kertas atau mengetiknya langsung di jari-jarimu." }
                ]
            },
            {
                q: "Saat mengikuti pelajaran atau rapat yang cukup panjang, apa yang membantumu tetap fokus?",
                options: [
                    { type: "V", text: "Melihat slide presentasi yang rapi, grafik, atau membuat catatan berwarna." },
                    { type: "A", text: "Mendengarkan intonasi suara pembicara dan sesekali ikut berdiskusi atau bertanya." },
                    { type: "K", text: "Mencoret-coret buku catatan, memegang pulpen, atau ikut sesi praktik langsung." }
                ]
            },
            {
                q: "Kalau sedang mencari alamat tempat baru, petunjuk mana yang paling kamu sukai?",
                options: [
                    { type: "V", text: "Peta visual dengan rute berwarna dan penanda gedung yang jelas." },
                    { type: "A", text: "Panduan suara GPS atau penjelasan lisan dari orang sekitar." },
                    { type: "K", text: "Langsung berjalan atau berkendara sambil mengingat belokan yang pernah dilewati." }
                ]
            },
            {
                q: "Saat waktu luang untuk bersantai, kegiatan mana yang paling sering kamu pilih?",
                options: [
                    { type: "V", text: "Membaca buku bergambar, menonton film, atau melihat galeri desain dan foto." },
                    { type: "A", text: "Mendengarkan musik, podcast seru, atau mengobrol santai bersama teman." },
                    { type: "K", text: "Berolahraga, memasak, berkebun, atau membuat kerajinan tangan." }
                ]
            },
            {
                q: "Ketika kamu harus menghafal materi untuk ujian besok, strategi andalanmu adalah...",
                options: [
                    { type: "V", text: "Membuat peta pikiran (mind map) dan menandai poin penting dengan stabilo." },
                    { type: "A", text: "Membaca catatan dengan suara lantang atau menjelaskannya ke diri sendiri." },
                    { type: "K", text: "Belajar sambil berjalan pelan atau mengerjakan latihan soal berulang kali." }
                ]
            },
            {
                q: "Apa yang biasanya paling mudah memecah konsentrasimu saat sedang belajar?",
                options: [
                    { type: "V", text: "Meja yang berantakan atau gerakan visual yang ramai di depan mata." },
                    { type: "A", text: "Suara bising, obrolan orang di sekitar, atau notifikasi yang berbunyi terus." },
                    { type: "K", text: "Harus duduk diam terlalu lama tanpa bisa bergerak atau meregangkan badan." }
                ]
            },
            {
                q: "Saat menceritakan pengalaman seru ke teman, ciri khasmu biasanya adalah...",
                options: [
                    { type: "V", text: "Menjelaskan dengan detail warna, tempat, dan suasana seperti yang kamu lihat." },
                    { type: "A", text: "Menirukan gaya bicara, suara, dan dialog yang terjadi saat itu." },
                    { type: "K", text: "Banyak menggunakan gerakan tangan dan ekspresi tubuh agar ceritanya hidup." }
                ]
            }
        ];

        const tipsByType = {
            V: {
                title: "Visual",
                colorClass: "vak-v",
                bgClass: "bg-vak-v",
                summary: "Otakmu paling cepat menangkap informasi saat disajikan dalam bentuk gambar, warna, dan tata letak yang rapi.",
                tips: [
                    { head: "Gunakan Mind Map & Diagram", desc: "Ubah catatan panjang menjadi bagan alur, tabel perbandingan, atau peta pikiran berwarna." },
                    { head: "Kode Warna Stabilo", desc: "Bedakan definisi, contoh, dan poin wajib hafal menggunakan warna stabilo yang konsisten." },
                    { head: "Flashcard Bergambar", desc: "Tempelkan simbol atau sketsa sederhana di kartu hafalan agar memori visualmu langsung bekerja." }
                ]
            },
            A: {
                title: "Auditori",
                colorClass: "vak-a",
                bgClass: "bg-vak-a",
                summary: "Kamu paling mudah menyerap materi melalui suara, ritme, diskusi dua arah, dan penjelasan lisan.",
                tips: [
                    { head: "Baca dengan Suara Lantang", desc: "Bacakan rangkuman materi dengan suara jelas atau rekam lalu dengarkan kembali saat santai." },
                    { head: "Teknik Ajarkan Ulang", desc: "Jelaskan kembali materi yang baru kamu pelajari kepada teman atau diri sendiri secara lisan." },
                    { head: "Belajar lewat Podcast / Audio", desc: "Cari video penjelasan atau audio ringkasan agar telingamu terbiasa dengan istilah penting." }
                ]
            },
            K: {
                title: "Kinestetik",
                colorClass: "vak-k",
                bgClass: "bg-vak-k",
                summary: "Kamu belajar paling maksimal saat terlibat langsung, bergerak, mencoba simulasi, dan merasakan pengalaman nyata.",
                tips: [
                    { head: "Belajar Sambil Praktik", desc: "Langsung kerjakan contoh soal, buat proyek mini, atau lakukan simulasi dari teori yang dibaca." },
                    { head: "Gunakan Teknik Pomodoro Aktif", desc: "Setiap 25 menit belajar, berdiri dan lakukan peregangan singkat 5 menit agar fokus tetap segar." },
                    { head: "Tulis Ulang dengan Tangan", desc: "Menyalin poin inti di kertas membantu otot dan otakmu mengunci informasi lebih kuat." }
                ]
            }
        };

        // --- 2. State Aplikasi ---
        let currentQuestion = 0;
        let answers = new Array(quizData.length).fill(null); // Menyimpan 'V' | 'A' | 'K'
        let shuffledOptionsPerQuestion = [];
        let userData = { name: "", email: "" };
        let lastResultSummaryText = "";

        // Acak pilihan jawaban setiap kali kuis dimulai
        function initShuffledOptions() {
            shuffledOptionsPerQuestion = quizData.map(item => {
                const copy = [...item.options];
                for (let i = copy.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [copy[i], copy[j]] = [copy[j], copy[i]];
                }
                return copy;
            });
        }

        // --- 3. Pengaturan Tema (Terang / Gelap) ---
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = document.getElementById('themeIcon');
        const themeLabel = document.getElementById('themeLabel');

        function applyTheme(theme) {
            if (theme === 'dark') {
                document.documentElement.setAttribute('data-theme', 'dark');
                themeIcon.textContent = '☀️';
                themeLabel.textContent = 'Terang';
            } else {
                document.documentElement.removeAttribute('data-theme');
                themeIcon.textContent = '🌙';
                themeLabel.textContent = 'Gelap';
            }
            try { localStorage.setItem('belajarpas-theme', theme); } catch (e) {}
        }

        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            applyTheme(isDark ? 'light' : 'dark');
        });

        // Inisialisasi tema tersimpan
        let savedTheme; try { savedTheme = localStorage.getItem('belajarpas-theme'); } catch (e) {}
        if (savedTheme === 'dark') applyTheme('dark');

        // --- 4. Navigasi Halaman ---
        function showSection(sectionName) {
            ['heroSection', 'quizSection', 'formSection', 'resultSection'].forEach(id => {
                document.getElementById(id).classList.add('hidden');
            });
            document.getElementById(sectionName + 'Section').classList.remove('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function scrollToPreview() {
            document.getElementById('vakPreview').scrollIntoView({ behavior: 'smooth' });
        }

        function startQuiz() {
            currentQuestion = 0;
            answers = new Array(quizData.length).fill(null);
            initShuffledOptions();
            showSection('quiz');
            renderQuestion();
        }

        function restartQuiz() {
            document.getElementById('identityForm').reset();
            startQuiz();
        }

        function backToLastQuestion() {
            currentQuestion = quizData.length - 1;
            showSection('quiz');
            renderQuestion();
        }

        // --- 5. Render Kuis & Indikator Progres Bulat ---
        function renderProgressDots() {
            const container = document.getElementById('progressDots');
            container.innerHTML = '';
            let doneCount = 0;

            answers.forEach((ans, idx) => {
                if (ans !== null) doneCount++;
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'progress-dot';
                if (ans !== null) dot.classList.add('done');
                if (idx === currentQuestion) dot.classList.add('current');
                dot.textContent = idx + 1;
                dot.title = `Ke soal ${idx + 1}`;
                dot.onclick = () => {
                    currentQuestion = idx;
                    renderQuestion();
                };
                container.appendChild(dot);
            });

            document.getElementById('answeredCount').textContent = `${doneCount}/${quizData.length} Terisi`;
        }

        function renderQuestion() {
            renderProgressDots();
            document.getElementById('quizError').classList.add('hidden');

            const item = quizData[currentQuestion];
            const options = shuffledOptionsPerQuestion[currentQuestion];
            const labels = ['A', 'B', 'C'];

            document.getElementById('quizStepTitle').textContent = `Pertanyaan ${currentQuestion + 1} dari ${quizData.length}`;
            document.getElementById('qNumberBadge').textContent = `NO. 0${currentQuestion + 1}`;
            document.getElementById('qText').textContent = item.q;

            const container = document.getElementById('optionsContainer');
            container.innerHTML = '';

            options.forEach((opt, idx) => {
                const isSelected = answers[currentQuestion] === opt.type;
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `ljk-option w-full p-4 sm:p-5 text-left flex items-center gap-4 ${isSelected ? 'selected' : ''}`;
                btn.innerHTML = `
                    <span class="ljk-bubble">${labels[idx]}</span>
                    <span class="text-base sm:text-lg leading-snug font-semibold">${opt.text}</span>
                `;
                btn.onclick = () => {
                    answers[currentQuestion] = opt.type;
                    document.getElementById('quizError').classList.add('hidden');
                    renderQuestion();
                };
                container.appendChild(btn);
            });

            // Atur tombol navigasi
            document.getElementById('prevBtn').style.visibility = currentQuestion === 0 ? 'hidden' : 'visible';
            const nextBtnSpan = document.querySelector('#nextBtn span');
            nextBtnSpan.textContent = currentQuestion === quizData.length - 1 ? 'Lanjut ke Identitas' : 'Selanjutnya';
        }

        function prevQuestion() {
            if (currentQuestion > 0) {
                currentQuestion--;
                renderQuestion();
            }
        }

        function nextQuestion() {
            if (answers[currentQuestion] === null) {
                document.getElementById('quizError').classList.remove('hidden');
                return;
            }
            if (currentQuestion < quizData.length - 1) {
                currentQuestion++;
                renderQuestion();
            } else {
                showSection('form');
            }
        }

        // --- 6. Submit Form & Tampilkan Hasil ---
        function submitForm(event) {
            event.preventDefault();
            userData.name = document.getElementById('userName').value.trim();
            userData.email = document.getElementById('userEmail').value.trim();
            renderResult();
            showSection('result');
        }

        function renderResult() {
            const scores = { V: 0, A: 0, K: 0 };
            answers.forEach(a => {
                if (scores[a] !== undefined) scores[a]++;
            });

            const total = quizData.length;
            const pctV = Math.round((scores.V / total) * 100);
            const pctA = Math.round((scores.A / total) * 100);
            const pctK = Math.round((scores.K / total) * 100);

            // Tentukan gaya dominan
            const maxScore = Math.max(scores.V, scores.A, scores.K);
            const dominantKeys = ['V', 'A', 'K'].filter(k => scores[k] === maxScore);
            const dominantNames = dominantKeys.map(k => tipsByType[k].title).join(' & ');

            document.getElementById('resultGreeting').textContent = `Hai ${userData.name}, ini hasil gaya belajarmu:`;
            const headline = document.getElementById('resultHeadline');
            headline.textContent = dominantKeys.length > 1 ? `Kombinasi ${dominantNames}!` : `Tipe ${dominantNames}!`;
            headline.className = `text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight ${tipsByType[dominantKeys[0]].colorClass}`;

            const summaryText = dominantKeys.length > 1
                ? `Kamu punya keseimbangan kuat antara gaya ${dominantNames}. Memadukan metode dari keduanya akan membuat proses belajarmu jauh lebih efektif dan tidak membosankan!`
                : tipsByType[dominantKeys[0]].summary;
            document.getElementById('resultSummary').textContent = summaryText;

            // Update Skor & Progress Bar
            document.getElementById('scoreVText').textContent = `${scores.V}/${total} (${pctV}%)`;
            document.getElementById('scoreAText').textContent = `${scores.A}/${total} (${pctA}%)`;
            document.getElementById('scoreKText').textContent = `${scores.K}/${total} (${pctK}%)`;

            setTimeout(() => {
                document.getElementById('barV').style.width = `${pctV}%`;
                document.getElementById('barA').style.width = `${pctA}%`;
                document.getElementById('barK').style.width = `${pctK}%`;
            }, 80);

            // Render Tips Belajar untuk tipe dominan pertama
            const primaryInfo = tipsByType[dominantKeys[0]];
            const tipsContainer = document.getElementById('tipsContainer');
            tipsContainer.innerHTML = '';
            primaryInfo.tips.forEach((tip, i) => {
                const card = document.createElement('div');
                card.className = 'p-5 rounded-2xl border-2 border-bp-line bg-bp-bg';
                card.innerHTML = `
                    <span class="inline-flex w-8 h-8 rounded-full ${primaryInfo.bgClass} text-white font-display font-extrabold text-sm items-center justify-center mb-3">${i + 1}</span>
                    <h4 class="font-display font-extrabold text-base sm:text-lg mb-1.5 ${primaryInfo.colorClass}">${tip.head}</h4>
                    <p class="text-sm opacity-90 leading-relaxed">${tip.desc}</p>
                `;
                tipsContainer.appendChild(card);
            });

            document.getElementById('resultEmailNote').textContent = `Catatan: Email contoh (${userData.email}) hanya digunakan untuk tampilan lembar hasil lokal.`;

            lastResultSummaryText = `Hasil Kuis Gaya Belajar BelajarPas (${userData.name}):\nDominan: ${dominantNames}\n- Visual: ${scores.V}/${total} (${pctV}%)\n- Auditori: ${scores.A}/${total} (${pctA}%)\n- Kinestetik: ${scores.K}/${total} (${pctK}%)`;
        }

        // Salin Ringkasan tanpa navigator.clipboard agar aman di iFrame
        function copyResult() {
            const textarea = document.createElement('textarea');
            textarea.value = lastResultSummaryText;
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                const btn = document.getElementById('copyBtn');
                const oldText = btn.textContent;
                btn.textContent = 'Tersalin!';
                setTimeout(() => { btn.textContent = oldText; }, 1800);
            } catch (err) {
                console.error('Gagal menyalin teks:', err);
            }
            document.body.removeChild(textarea);
        }
    
// --- Akses aplikasi (simulasi demo) ---
let akses = location.hash === '#akses';
try { akses = akses || sessionStorage.getItem('bp-akses') === '1'; } catch (err) {}
const tampilAsli = showSection;
showSection = n => n === 'hero' ? (location.href = '../index.html') : tampilAsli(n);
if (akses) startQuiz(); else location.replace('../index.html');
