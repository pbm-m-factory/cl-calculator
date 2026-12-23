/* IACLE multilingual interface prototype. English is the scientific source. */
"use strict";
(()=>{
const languages={en:"English",es:"Español",id:"Bahasa Indonesia","zh-Hans":"简体中文",ko:"한국어",ja:"日本語"};
const codes=["es","id","zh-Hans","ko","ja"];
const rows=`Language	Idioma	Bahasa	语言	언어	言語
Ocular refraction	Refracción ocular	Refraksi okular	眼屈光度	안구 굴절력	眼屈折度
Corneal astigmatism	Astigmatismo corneal	Astigmatisme kornea	角膜散光	각막 난시	角膜乱視
Axial length	Longitud axial	Panjang aksial	眼轴长度	안축장	眼軸長
Rigid lens simulator	Simulador de lentes rígidas	Simulator lensa kaku	硬性接触镜模拟器	하드렌즈 시뮬레이터	ハードコンタクトレンズシミュレーター
Soft toric lens simulator	Simulador de lentes tóricas blandas	Simulator lensa torik lunak	软性散光接触镜模拟器	소프트 토릭렌즈 시뮬레이터	ソフトトーリックレンズシミュレーター
Oxygen permeability and transmissibility	Permeabilidad y transmisibilidad al oxígeno	Permeabilitas dan transmisibilitas oksigen	透氧系数与透氧量	산소투과계수 및 산소전달률	酸素透過係数と酸素透過率
Soft lens geometry	Geometría de lentes blandas	Geometri lensa lunak	软性接触镜几何形态	소프트렌즈 기하학	ソフトレンズの形状
About IACLE	Acerca de IACLE	Tentang IACLE	关于 IACLE	IACLE 소개	IACLEについて
Our mission	Nuestra misión	Misi kami	我们的使命	우리의 사명	私たちの使命
Join IACLE	Únete a IACLE	Bergabung dengan IACLE	加入 IACLE	IACLE 가입	IACLEに入会する
IACLE website	Sitio web de IACLE	Situs web IACLE	IACLE 网站	IACLE 웹사이트	IACLE ウェブサイト
How to join IACLE (membership brochure)	Cómo unirse a IACLE (folleto de afiliación)	Cara bergabung dengan IACLE (brosur keanggotaan)	如何加入 IACLE（会员手册）	IACLE 가입 방법(회원 안내서)	IACLE入会方法（会員案内）
Our industry partners	Nuestros socios de la industria	Mitra industri kami	我们的行业合作伙伴	산업 파트너	産業界のパートナー
IACLE industry partners	Socios de la industria de IACLE	Mitra industri IACLE	IACLE 行业合作伙伴	IACLE 산업 파트너	IACLE 産業界パートナー
Silver partners	Socios de plata	Mitra perak	银级合作伙伴	실버 파트너	シルバーパートナー
Bronze partners	Socios de bronce	Mitra perunggu	铜级合作伙伴	브론즈 파트너	ブロンズパートナー
2027 sponsorship brochure	Folleto de patrocinio 2027	Brosur sponsor 2027	2027 年赞助手册	2027 후원 안내서	2027年スポンサー案内
Clear	Borrar	Hapus	清除	지우기	クリア
Load example	Cargar ejemplo	Muat contoh	加载示例	예제 불러오기	例を読み込む
Test yourself	Ponte a prueba	Uji pemahaman	自我测试	자가 테스트	理解度チェック
Optional practice	Práctica opcional	Latihan opsional	选做练习	선택 연습	任意の練習
Check answer	Comprobar respuesta	Periksa jawaban	检查答案	정답 확인	解答を確認
New question	Nueva pregunta	Soal baru	新题目	새 문제	新しい問題
Answer	Respuesta	Jawaban	答案	답안	解答
Reset example	Restablecer ejemplo	Atur ulang contoh	重置示例	예제 초기화	例をリセット
Reset	Restablecer	Atur ulang	重置	초기화	リセット
Sphere	Esfera	Sferis	球镜	구면도수	球面度数
Cylinder	Cilindro	Silinder	柱镜	원주도수	円柱度数
Axis	Eje	Sumbu	轴位	축	軸
Sphere (D)	Esfera (D)	Sferis (D)	球镜 (D)	구면도수 (D)	球面度数 (D)
Cylinder (D)	Cilindro (D)	Silinder (D)	柱镜 (D)	원주도수 (D)	円柱度数 (D)
Back vertex distance	Distancia al vértice posterior	Jarak verteks belakang	镜眼距	정점간거리	頂点間距離
Intermediate calculations	Cálculos intermedios	Perhitungan antara	中间计算	중간 계산	途中計算
Meridian	Meridiano	Meridian	子午线	경선	経線
Spectacle	Gafas	Kacamata	框架眼镜	안경	眼鏡
Ocular	Ocular	Okular	眼	안구	眼
Vertex correction	Corrección de vértice	Koreksi verteks	顶点距校正	정점간거리 보정	頂点間距離補正
Unrounded (2 d.p.)	Sin redondear (2 dec.)	Tanpa pembulatan (2 desimal)	未取整（2 位小数）	반올림 전(소수점 2자리)	丸め前（小数第2位）
Difference in Ks → astigmatism	Diferencia de K → astigmatismo	Selisih K → astigmatisme	K值差 → 散光	K값 차이 → 난시	K値の差 → 乱視
Difference in corneal radii	Diferencia de radios corneales	Selisih radius kornea	角膜曲率半径差	각막 곡률반경 차이	角膜曲率半径の差
Astigmatism → difference in Ks	Astigmatismo → diferencia de K	Astigmatisme → selisih K	散光 → K值差	난시 → K값 차이	乱視 → K値の差
Corneal astigmatism magnitude	Magnitud del astigmatismo corneal	Besarnya astigmatisme kornea	角膜散光量	각막 난시량	角膜乱視量
How it works	Cómo funciona	Cara kerja	计算原理	계산 원리	計算方法
Axial length estimation	Estimación de longitud axial	Estimasi panjang aksial	眼轴长度估算	안축장 추정	眼軸長の推定
Demographic data	Datos demográficos	Data demografi	人口统计信息	인구학적 정보	基本情報
Age	Edad	Usia	年龄	나이	年齢
Sex	Sexo	Jenis kelamin	性别	성별	性別
Select	Seleccionar	Pilih	选择	선택	選択
Male	Masculino	Laki-laki	男性	남성	男性
Female	Femenino	Perempuan	女性	여성	女性
Keratometry	Queratometría	Keratometri	角膜曲率测量	각막곡률 측정	角膜曲率測定
Cycloplegic refraction	Refracción ciclopléjica	Refraksi sikloplegik	睫状肌麻痹验光	조절마비 굴절검사	調節麻痺下屈折
Calculation and source	Cálculo y fuente	Perhitungan dan sumber	计算与来源	계산 및 출처	計算と出典
Reported 95% limits of agreement	Límites de concordancia del 95% publicados	Batas kesepakatan 95% yang dilaporkan	报告的95%一致性界限	보고된 95% 일치한계	報告された95%一致限界
Ocular refraction (corneal plane)	Refracción ocular (plano corneal)	Refraksi okular (bidang kornea)	眼屈光度（角膜平面）	안구 굴절력(각막면)	眼屈折度（角膜面）
Trial lens (labelled power)	Lente de prueba (potencia nominal)	Lensa uji (daya tertera)	试戴镜（标示度数）	시험렌즈(표기 도수)	トライアルレンズ（表示度数）
Match ocular Rx	Igualar refracción ocular	Samakan dengan refraksi okular	匹配眼屈光度	안구 굴절력과 일치	眼屈折度と一致
Observed lens rotation	Rotación observada de la lente	Rotasi lensa yang diamati	观察到的镜片旋转	관찰된 렌즈 회전	観察されたレンズ回転
No rotation	Sin rotación	Tanpa rotasi	无旋转	회전 없음	回転なし
Apply axis compensation	Aplicar compensación del eje	Terapkan kompensasi sumbu	应用轴位补偿	축 보정 적용	軸補正を適用
Lens on eye · examiner view	Lente en el ojo · vista del examinador	Lensa pada mata · pandangan pemeriksa	眼上镜片 · 检查者视角	눈 위 렌즈 · 검사자 시점	装用レンズ・検者視点
Residual cylinder versus rotation	Cilindro residual frente a rotación	Silinder residual terhadap rotasi	残余柱镜与旋转	잔여 원주도수와 회전	残余円柱度数と回転
Worked calculation · power vectors	Cálculo desarrollado · vectores de potencia	Contoh perhitungan · vektor daya	计算示例 · 屈光力矢量	계산 예시 · 도수 벡터	計算例・パワーベクトル
Power vector (D)	Vector de potencia (D)	Vektor daya (D)	屈光力矢量 (D)	도수 벡터 (D)	パワーベクトル (D)
Residual cylinder magnitude (D)	Magnitud del cilindro residual (D)	Besarnya silinder residual (D)	残余柱镜量 (D)	잔여 원주도수 (D)	残余円柱度数 (D)
Compensated axis	Eje compensado	Sumbu terkompensasi	补偿轴位	보정 축	補正軸
On-eye lens cylinder axis	Eje cilíndrico de la lente en el ojo	Sumbu silinder lensa pada mata	眼上镜片柱镜轴位	눈 위 렌즈 원주축	装用レンズの円柱軸
Compensated labelled cylinder axis	Eje cilíndrico nominal compensado	Sumbu silinder tertera yang dikompensasi	补偿后的标示柱镜轴位	보정된 표기 원주축	補正後の表示円柱軸
Residual over-refraction	Sobrerrefracción residual	Refraksi tambahan residual	残余验光	잔여 덧굴절	残余オーバーレフラクション
Oxygen permeability of conventional hydrogels	Permeabilidad al oxígeno de hidrogeles convencionales	Permeabilitas oksigen hidrogel konvensional	传统水凝胶的透氧系数	일반 하이드로겔의 산소투과계수	従来型ハイドロゲルの酸素透過係数
Water content (%)	Contenido de agua (%)	Kadar air (%)	含水量 (%)	함수율 (%)	含水率 (%)
Estimated Dk	Dk estimado	Estimasi Dk	估算 Dk	추정 Dk	推定Dk
Compare two lenses	Comparar dos lentes	Bandingkan dua lensa	比较两种镜片	두 렌즈 비교	2つのレンズを比較
Lens A	Lente A	Lensa A	镜片 A	렌즈 A	レンズA
Lens B	Lente B	Lensa B	镜片 B	렌즈 B	レンズB
Thickness (µm)	Espesor (µm)	Ketebalan (µm)	厚度 (µm)	두께 (µm)	厚さ (µm)
Material Dk	Dk del material	Dk bahan	材料 Dk	재질 Dk	素材Dk
Thickness	Espesor	Ketebalan	厚度	두께	厚さ
Same Dk, different thickness	Mismo Dk, distinto espesor	Dk sama, ketebalan berbeda	相同 Dk，不同厚度	동일 Dk, 다른 두께	同じDk、異なる厚さ
Same thickness, different Dk	Mismo espesor, distinto Dk	Ketebalan sama, Dk berbeda	相同厚度，不同 Dk	동일 두께, 다른 Dk	同じ厚さ、異なるDk
Same Dk/t	Mismo Dk/t	Dk/t sama	相同 Dk/t	동일 Dk/t	同じDk/t
Units and worked calculation	Unidades y cálculo desarrollado	Satuan dan contoh perhitungan	单位与计算示例	단위 및 계산 예시	単位と計算例
How lens power changes the thickness profile	Cómo la potencia cambia el perfil de espesor	Pengaruh daya lensa terhadap profil ketebalan	镜片度数如何改变厚度分布	렌즈 도수에 따른 두께 변화	レンズ度数による厚さ分布の変化
Minimum thickness (µm)	Espesor mínimo (µm)	Ketebalan minimum (µm)	最小厚度 (µm)	최소 두께 (µm)	最小厚さ (µm)
Optic zone diameter (mm)	Diámetro de zona óptica (mm)	Diameter zona optik (mm)	光学区直径 (mm)	광학부 직경 (mm)	光学部径 (mm)
Refractive index	Índice de refracción	Indeks bias	折射率	굴절률	屈折率
Lens power (D)	Potencia de la lente (D)	Daya lensa (D)	镜片度数 (D)	렌즈 도수 (D)	レンズ度数 (D)
Plano	Plano	Plano	平光	무도수	度なし
Optic zone	Zona óptica	Zona optik	光学区	광학부	光学部
Model assumptions	Supuestos del modelo	Asumsi model	模型假设	모델 가정	モデルの仮定
Optic zone cross-section	Sección de la zona óptica	Penampang zona optik	光学区截面	광학부 단면	光学部断面
Local oxygen transmissibility	Transmisibilidad local de oxígeno	Transmisibilitas oksigen lokal	局部透氧量	국소 산소전달률	局所酸素透過率
Soft lens sagittal geometry	Geometría sagital de lentes blandas	Geometri sagital lensa lunak	软镜矢高几何	소프트렌즈 시상면 기하학	ソフトレンズのサジタル形状
Anterior eye	Segmento anterior	Segmen anterior mata	眼前部	안구 전면	眼前部
Corneal radius (mm)	Radio corneal (mm)	Radius kornea (mm)	角膜曲率半径 (mm)	각막 곡률반경 (mm)	角膜曲率半径 (mm)
Corneal diameter (mm)	Diámetro corneal (mm)	Diameter kornea (mm)	角膜直径 (mm)	각막 직경 (mm)	角膜径 (mm)
Corneal eccentricity	Excentricidad corneal	Eksentrisitas kornea	角膜偏心率	각막 이심률	角膜離心率
Eccentricity	Excentricidad	Eksentrisitas	偏心率	이심률	離心率
Total diameter (mm)	Diámetro total (mm)	Diameter total (mm)	总直径 (mm)	전체 직경 (mm)	全径 (mm)
Total diameter	Diámetro total	Diameter total	总直径	전체 직경	全径
Model eccentricity	Excentricidad del modelo	Eksentrisitas model	模型偏心率	모델 이심률	モデル離心率
Cross-section · apices aligned	Sección transversal · ápices alineados	Penampang · apeks sejajar	截面 · 顶点对齐	단면 · 정점 정렬	断面・頂点を整列
At each lens diameter	En cada diámetro de lente	Pada setiap diameter lensa	各镜片直径处	각 렌즈 직경에서	各レンズ径で
Same BOZR, different diameter	Mismo BOZR, distinto diámetro	BOZR sama, diameter berbeda	相同 BOZR，不同直径	동일 BOZR, 다른 직경	同じBOZR、異なる径
Same diameter, different BOZR	Mismo diámetro, distinto BOZR	Diameter sama, BOZR berbeda	相同直径，不同 BOZR	동일 직경, 다른 BOZR	同じ径、異なるBOZR
Same BOZR and diameter, different shape	Mismo BOZR y diámetro, distinta forma	BOZR dan diameter sama, bentuk berbeda	相同 BOZR 和直径，不同形态	동일 BOZR 및 직경, 다른 형태	同じBOZRと径、異なる形状
Calculation and model assumptions	Cálculo y supuestos del modelo	Perhitungan dan asumsi model	计算与模型假设	계산 및 모델 가정	計算とモデルの仮定
From geometry to clinical assessment	De la geometría a la evaluación clínica	Dari geometri ke penilaian klinis	从几何形态到临床评估	기하학에서 임상 평가로	形状から臨床評価へ
Sag (µm)	Altura sagital (µm)	Tinggi sagital (µm)	矢高 (µm)	시상고 (µm)	サジタル高 (µm)
Fitting parameters	Parámetros de adaptación	Parameter fitting	验配参数	피팅 매개변수	フィッティングパラメータ
Cornea	Córnea	Kornea	角膜	각막	角膜
Rigid lens	Lente rígida	Lensa kaku	硬性接触镜	하드렌즈	ハードレンズ
Lens design	Diseño de lente	Desain lensa	镜片设计	렌즈 설계	レンズデザイン
Custom three-curve lens	Lente personalizada de tres curvas	Lensa tiga kurva khusus	自定义三弧镜片	맞춤형 3곡선 렌즈	カスタム3カーブレンズ
Flatter fit	Adaptación más plana	Fitting lebih datar	较平验配	더 평평한 피팅	フラットなフィッティング
Steeper fit	Adaptación más cerrada	Fitting lebih curam	较陡验配	더 가파른 피팅	スティープなフィッティング
On flat K	Sobre K plano	Pada K datar	平坦 K 值	평평한 K값	フラットK上
Advanced lens geometry	Geometría avanzada de lente	Geometri lensa lanjutan	高级镜片几何	고급 렌즈 기하학	詳細なレンズ形状
Lens position	Posición de lente	Posisi lensa	镜片位置	렌즈 위치	レンズ位置
Centre lens	Centrar lente	Pusatkan lensa	镜片居中	렌즈 중심 정렬	レンズを中央に
Reset all	Restablecer todo	Atur ulang semua	全部重置	모두 초기화	すべてリセット
3D assembly	Montaje 3D	Susunan 3D	三维组合	3D 조립체	3D構成
Open 3D assembly ↓	Abrir montaje 3D ↓	Buka susunan 3D ↓	打开三维组合 ↓	3D 조립체 열기 ↓	3D構成を開く ↓
Tear-lens optics	Óptica de la lente lagrimal	Optik lensa air mata	泪液镜光学	눈물렌즈 광학	涙液レンズ光学
Compare fittings	Comparar adaptaciones	Bandingkan fitting	比较验配	피팅 비교	フィッティング比較
Cross-section	Sección transversal	Penampang	截面	단면	断面
Simulated fluorescein	Fluoresceína simulada	Simulasi fluorescein	模拟荧光素图	형광 패턴 시뮬레이션	フルオレセインシミュレーション
Fluorescein	Fluoresceína	Fluorescein	荧光素	형광염색	フルオレセイン
3D / map max	Máximo 3D / mapa	Maksimum 3D / peta	三维/图像最大值	3D/지도 최댓값	3D/マップ最大値
Assembly	Montaje	Susunan	组合	조립체	構成
Tear film	Película lagrimal	Lapisan air mata	泪膜	눈물막	涙液層
Assemble	Montar	Satukan	组合	조립	組み立て
Disassemble	Desmontar	Pisahkan	分解	분해	分解
Anterior	Anterior	Anterior	前面	전면	前面
Side	Lateral	Samping	侧面	측면	側面
Reset view	Restablecer vista	Atur ulang tampilan	重置视图	보기 초기화	ビューをリセット
Tear-film geometry	Geometría de película lagrimal	Geometri lapisan air mata	泪膜几何	눈물막 기하학	涙液層の形状
True geometry (1×)	Geometría real (1×)	Geometri sebenarnya (1×)	真实比例 (1×)	실제 기하학 (1×)	実寸形状 (1×)
Preserve anterior (lens) surface	Conservar superficie anterior (lente)	Pertahankan permukaan anterior (lensa)	保留前表面（镜片）	전면(렌즈) 유지	前面（レンズ）を保持
Preserve posterior (corneal) surface	Conservar superficie posterior (corneal)	Pertahankan permukaan posterior (kornea)	保留后表面（角膜）	후면(각막) 유지	後面（角膜）を保持
Colour tear film by thickness	Colorear película lagrimal según espesor	Warnai lapisan air mata menurut ketebalan	按厚度着色泪膜	두께별 눈물막 색상	涙液層を厚さで色分け
Transparent lens	Lente transparente	Lensa transparan	透明镜片	투명 렌즈	透明レンズ
Compare fittings side by side	Comparar adaptaciones en paralelo	Bandingkan fitting berdampingan	并排比较验配	나란히 피팅 비교	フィッティングを並べて比較
Comparison	Comparación	Perbandingan	比较	비교	比較
Steeper / current / flatter BOZR	BOZR más cerrado / actual / más plano	BOZR lebih curam / saat ini / lebih datar	更陡/当前/更平 BOZR	더 가파른/현재/더 평평한 BOZR	スティープ／現在／フラット BOZR
BOZR difference	Diferencia de BOZR	Selisih BOZR	BOZR 差值	BOZR 차이	BOZRの差
Display	Visualización	Tampilan	显示	표시	表示
Thickness map	Mapa de espesor	Peta ketebalan	厚度图	두께 지도	厚さマップ
3D tear exaggeration	Exageración 3D de lágrima	Pembesaran air mata 3D	三维泪液放大	3D 눈물 과장	3D涙液強調
Auto-rotate together	Rotación automática conjunta	Rotasi otomatis bersama	同步自动旋转	함께 자동 회전	同時自動回転
Anterior view	Vista anterior	Tampilan anterior	前视图	전면 보기	前面図
Side view	Vista lateral	Tampilan samping	侧视图	측면 보기	側面図
Your prediction	Tu predicción	Prediksi Anda	你的预测	예측 답안	予測
Your answer (D)	Tu respuesta (D)	Jawaban Anda (D)	你的答案 (D)	답안 (D)	解答 (D)
Explore this scenario	Explorar este caso	Jelajahi skenario ini	探索此情景	이 사례 탐색	この症例を探索
Interpret the fit	Interpretar la adaptación	Interpretasikan fitting	解读验配	피팅 해석	フィッティングの解釈
Geometry and sources	Geometría y fuentes	Geometri dan sumber	几何形态与来源	기하학 및 출처	形状と出典
Install on your device	Instalar en tu dispositivo	Instal di perangkat Anda	安装到设备	기기에 설치	端末にインストール
Calculators	Calculadoras	Kalkulator	计算器	계산기	計算ツール
For conventional (non-silicone) hydrogels only, Dk can be estimated from water content. This relationship does not apply to silicone hydrogels.	Solo para hidrogeles convencionales (sin silicona), el Dk puede estimarse a partir del contenido de agua. No se aplica a los hidrogeles de silicona.	Hanya untuk hidrogel konvensional (non-silikon), Dk dapat diestimasi dari kadar air. Hubungan ini tidak berlaku untuk hidrogel silikon.	仅对传统（非硅）水凝胶，可根据含水量估算 Dk。此关系不适用于硅水凝胶。	일반(비실리콘) 하이드로겔에서만 함수율로 Dk를 추정할 수 있습니다. 실리콘 하이드로겔에는 적용되지 않습니다.	従来型（非シリコーン）ハイドロゲルに限り、含水率からDkを推定できます。シリコーンハイドロゲルには適用できません。
IACLE advances contact lens education internationally to improve the quality of contact lens practice and patient care. Founded in 1979, the Association supports educators and institutions around the world through teaching resources, professional development, qualifications and a global network of colleagues.	IACLE promueve la educación en lentes de contacto a nivel internacional para mejorar la calidad de la práctica y la atención al paciente. Fundada en 1979, apoya a docentes e instituciones de todo el mundo con recursos didácticos, desarrollo profesional, cualificaciones y una red mundial de colegas.	IACLE memajukan pendidikan lensa kontak secara internasional untuk meningkatkan mutu praktik serta pelayanan pasien. Berdiri pada 1979, asosiasi ini mendukung pendidik dan institusi di seluruh dunia melalui sumber belajar, pengembangan profesional, kualifikasi, dan jejaring kolega global.	IACLE 在全球推进接触镜教育，提升接触镜临床实践和患者护理的质量。协会成立于 1979 年，通过教学资源、专业发展、资格认证和全球同仁网络支持世界各地的教育工作者与机构。	IACLE은 콘택트렌즈 실무와 환자 관리의 질을 높이기 위해 국제적으로 콘택트렌즈 교육을 발전시킵니다. 1979년 설립되어 교육 자료, 전문성 개발, 자격 인증 및 글로벌 동료 네트워크를 통해 세계 각국의 교육자와 기관을 지원합니다.	IACLEはコンタクトレンズ臨床と患者ケアの質を高めるため、国際的にコンタクトレンズ教育を推進しています。1979年に設立され、教材、専門能力開発、資格認定、世界規模のネットワークを通じて各国の教育者と教育機関を支援しています。
Become part of an international community of contact lens educators. Visit the IACLE website and its Membership menu for eligibility, benefits and application information.	Forma parte de una comunidad internacional de educadores en lentes de contacto. Consulta la sección de afiliación del sitio web de IACLE para conocer requisitos, beneficios y cómo solicitar el ingreso.	Jadilah bagian dari komunitas internasional pendidik lensa kontak. Kunjungi situs IACLE dan menu Keanggotaan untuk informasi persyaratan, manfaat, dan pendaftaran.	加入国际接触镜教育工作者群体。访问 IACLE 网站的会员栏目，了解申请资格、权益和入会信息。	국제 콘택트렌즈 교육자 커뮤니티에 참여하세요. IACLE 웹사이트의 회원 메뉴에서 자격, 혜택 및 신청 정보를 확인할 수 있습니다.	国際的なコンタクトレンズ教育者コミュニティに参加しましょう。入会資格、特典、申請方法はIACLEウェブサイトのMembershipメニューをご覧ください。
We gratefully acknowledge the support of our industry partners. Their investment in education helps IACLE develop and share resources, connect educators and extend the reach of contact lens education worldwide.	Agradecemos el apoyo de nuestros socios de la industria. Su inversión en educación permite a IACLE desarrollar y compartir recursos, conectar a docentes y ampliar el alcance de la educación en lentes de contacto en todo el mundo.	Kami berterima kasih atas dukungan mitra industri kami. Investasi mereka dalam pendidikan membantu IACLE mengembangkan dan berbagi sumber daya, menghubungkan pendidik, serta memperluas jangkauan pendidikan lensa kontak di seluruh dunia.	衷心感谢行业合作伙伴的支持。他们对教育的投入帮助 IACLE 开发和共享资源、联系教育工作者，并扩大接触镜教育在全球的覆盖范围。	산업 파트너의 지원에 깊이 감사드립니다. 교육에 대한 투자는 IACLE이 자료를 개발하고 공유하며 교육자들을 연결하고 전 세계 콘택트렌즈 교육의 범위를 확대하는 데 기여합니다.	産業界のパートナーのご支援に心より感謝します。教育への投資により、IACLEは教材の開発・共有、教育者間の連携、世界各地へのコンタクトレンズ教育の普及を進めています。
Translation preview: navigation and selected interface text are translated. Some explanations, diagrams and practice questions remain in English. Please review technical terminology before wider distribution.	Vista previa de traducción: se han traducido la navegación y parte de la interfaz. Algunas explicaciones, diagramas y preguntas siguen en inglés. Revisa la terminología técnica antes de una distribución más amplia.	Pratinjau terjemahan: navigasi dan sebagian antarmuka telah diterjemahkan. Beberapa penjelasan, diagram, dan soal latihan masih dalam bahasa Inggris. Mohon tinjau terminologi teknis sebelum distribusi lebih luas.	翻译预览：导航和部分界面文字已翻译。部分说明、图表和练习仍为英文。请在广泛发布之前核对专业术语。	번역 미리보기: 탐색 메뉴와 일부 인터페이스를 번역했습니다. 일부 설명, 도표 및 연습 문제는 영어로 남아 있습니다. 널리 배포하기 전에 전문 용어를 검토해 주세요.	翻訳プレビュー：ナビゲーションと一部の画面表示を翻訳しました。一部の説明、図、練習問題は英語のままです。広く配布する前に専門用語をご確認ください。`;
const dictionary=Object.fromEntries(rows.split("\n").map(row=>{const [en,...translations]=row.split("\t");return [en,translations]}));
const param=new URLSearchParams(location.search);
let stored="en";try{stored=localStorage.getItem("iacle-language")||"en"}catch(e){}
let lang=param.get("lang")||stored;
if(!Object.hasOwn(languages,lang))lang="en";
try{localStorage.setItem("iacle-language",lang)}catch(e){}
const index=codes.indexOf(lang), translate=s=>index<0?s:dictionary[s]?.[index]||s;
function run(){
 const nav=document.querySelector('nav[aria-label="Calculators"]');if(!nav)return;
 const controls=document.createElement("div");controls.className="iacle-language-control";
 const label=document.createElement("label");label.htmlFor="iacle-language";label.textContent=translate("Language");
 const select=document.createElement("select");select.id="iacle-language";
 for(const [code,name] of Object.entries(languages)){const option=document.createElement("option");option.value=code;option.textContent=name;select.append(option)}
 select.value=lang;select.addEventListener("change",()=>{const url=new URL(location.href);url.searchParams.set("lang",select.value);location.href=url.href});
 controls.append(label,select);nav.before(controls);
 for(const a of nav.querySelectorAll("a[href]")){const url=new URL(a.href);url.searchParams.set("lang",lang);a.href=url.href}
 if(index<0)return;
 document.documentElement.lang=lang;
 const notice=document.createElement("p");notice.className="iacle-translation-notice";notice.textContent=translate("Translation preview: navigation and selected interface text are translated. Some explanations, diagrams and practice questions remain in English. Please review technical terminology before wider distribution.");controls.after(notice);
 // Preserve the numeric scientific data, formulas, links and sponsor artwork. Translate exact text nodes.
 function translateNode(node){
  if(node.nodeType===Node.TEXT_NODE){if(node.parentElement?.closest("script,style,#iacle-language"))return;
   const s=node.nodeValue,t=s.trim(),replacement=translate(t);
   if(t&&replacement!==t)node.nodeValue=s.replace(t,replacement);
  }else if(node.nodeType===Node.ELEMENT_NODE){if(node.closest("script,style,#iacle-language"))return;
   for(const attr of ["aria-label","title","placeholder","alt"]){const value=node.getAttribute(attr);if(value&&translate(value)!==value)node.setAttribute(attr,translate(value))}
   for(const child of node.childNodes)translateNode(child)
  }
 }
 translateNode(document.body);
 document.title=document.title.split(" · ").map(translate).join(" · ");
 const observer=new MutationObserver(records=>{for(const record of records){if(record.type==="characterData")translateNode(record.target);else for(const node of record.addedNodes)translateNode(node)}});
 observer.observe(document.body,{subtree:true,childList:true,characterData:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();
})();
