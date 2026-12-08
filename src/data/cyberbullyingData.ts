import heroDigitalShieldImg from '../assets/images/hero_digital_shield_1796755979670.jpg';
import sceneGroupChatImg from '../assets/images/scene_group_chat_1796755979434.jpg';
import sceneOnlineGameImg from '../assets/images/scene_online_game_1796755981067.jpg';
import sceneTrustedAdultImg from '../assets/images/scene_trusted_adult_1796755980816.jpg';

export type ChoiceQuality = 'safe' | 'caution' | 'risky';

export interface ChatBubble {
  id: string;
  sender: string;
  initials: string;
  time: string;
  text: string;
  isUser?: boolean;
  tone?: 'normal' | 'hurtful' | 'supportive';
}

export interface ScenarioChoice {
  id: string;
  text: string;
  nextNodeId: string;
  quality: ChoiceQuality;
  safetyDelta: number;
  empathyDelta: number;
  feedbackTitle: string;
  feedbackBody: string;
}

export interface ScenarioNode {
  id: string;
  situationNote: string;
  messages: ChatBubble[];
  choices?: ScenarioChoice[];
  isEnding?: boolean;
  outcomeType?: 'safe' | 'partial' | 'risky';
  outcomeTitle?: string;
  outcomeLesson?: string;
}

export interface CyberScenario {
  id: string;
  number: number;
  title: string;
  platform: string;
  role: 'Tanık' | 'Hedef' | 'Empati Perspektifi';
  duration: string;
  image: string;
  imageAlt: string;
  summary: string;
  startNodeId: string;
  nodes: Record<string, ScenarioNode>;
}

export type MessageCategory = 'joke' | 'conflict' | 'cyberbullying';

export interface DetectiveCase {
  id: string;
  number: number;
  platform: string;
  sender: string;
  message: string;
  context: string;
  reaction: string;
  correctType: MessageCategory;
  criteria: {
    intent: string;
    repetition: string;
    harm: string;
  };
  explanation: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  requirementText: string;
}

export const SCENARIOS: CyberScenario[] = [
  {
    id: 'sc-group-photo',
    number: 1,
    title: 'Sınıf Grubunda İzinsiz Fotoğraf',
    platform: 'Sınıf Sohbet Grubu',
    role: 'Tanık',
    duration: '3 dk',
    image: sceneGroupChatImg,
    imageAlt: 'Okul koridorunda birbirine destek olan ortaokul öğrencileri',
    summary:
      'Sınıf grubunda bir arkadaşının habersiz çekilmiş komik görünen bir fotoğrafı paylaşılıyor ve birkaç kişi alaycı mesajlar yazıyor.',
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        situationNote: '6-B Sınıf Grubu bildirimleri arka arkaya geliyor. Sen konuşmayı okuyorsun.',
        messages: [
          {
            id: 'm1',
            sender: 'Efe',
            initials: 'EF',
            time: '16:12',
            text: 'Beden dersinde Mert uyuyakalmış :) Bunu profil fotoğrafı yapalım bence!',
            tone: 'hurtful'
          },
          {
            id: 'm2',
            sender: 'Batu',
            initials: 'BA',
            time: '16:13',
            text: 'Hahaha çok iyi çıkmış, herkes görsün başka sınıflara da atayım.',
            tone: 'hurtful'
          },
          {
            id: 'm3',
            sender: 'Mert',
            initials: 'ME',
            time: '16:14',
            text: 'Lütfen silin şunu, iznim olmadan paylaşmayın!',
            tone: 'normal'
          }
        ],
        choices: [
          {
            id: 'c1-safe',
            text: 'Gruba "Mert rahatsız oldu, fotoğrafı hemen silmelisiniz" yazıp Mert’e özelden destek mesajı atarım.',
            nextNodeId: 'n2_safe',
            quality: 'safe',
            safetyDelta: 25,
            empathyDelta: 30,
            feedbackTitle: 'Güçlü Tanık Duruşu',
            feedbackBody:
              'Bir zorbalığa sessiz kalmadın ve arkadaşının sınırını net ama saygılı bir dille savundun. Özelden destek vermek mağdurun yalnızlık hissini hızla azaltır.'
          },
          {
            id: 'c1-caution',
            text: 'Hiçbir şey yazmam, gruptan sessizce çıkıp konuyu görmezden gelirim.',
            nextNodeId: 'n2_silent',
            quality: 'caution',
            safetyDelta: 5,
            empathyDelta: 5,
            feedbackTitle: 'Sessiz Kalmak Zorbalığı Durdurmaz',
            feedbackBody:
              'Kötü bir şey yazmamak iyi olsa da kimse itiraz etmediğinde zorbalığı yapan kişiler bunu onay gibi algılayabilir.'
          },
          {
            id: 'c1-risky',
            text: 'Grup bozulmasın diye gülücük emojisi atar, "abartma Mert ya" yazarım.',
            nextNodeId: 'n2_risky',
            quality: 'risky',
            safetyDelta: -15,
            empathyDelta: -20,
            feedbackTitle: 'Şaka Değil, İzinsiz Paylaşım',
            feedbackBody:
              'Kişi rahatsız olduğunu açıkça söylediğinde gülmeye devam etmek zorbalığı büyütür ve izinsiz fotoğraf paylaşımını normalleştirir.'
          }
        ]
      },
      n2_safe: {
        id: 'n2_safe',
        situationNote: 'Senin mesajından sonra gruptaki hava değişiyor.',
        messages: [
          {
            id: 'm4',
            sender: 'Sen',
            initials: 'SN',
            time: '16:15',
            text: 'Arkadaşlar Mert rahatsız olduğunu söyledi. İzinsiz fotoğraf paylaşmak doğru değil, fotoğrafı silelim.',
            isUser: true,
            tone: 'supportive'
          },
          {
            id: 'm5',
            sender: 'Zeynep',
            initials: 'ZE',
            time: '16:15',
            text: 'Katılıyorum, ben de komik olduğunu düşünmüyorum. Silelim.',
            tone: 'supportive'
          },
          {
            id: 'm6',
            sender: 'Efe',
            initials: 'EF',
            time: '16:16',
            text: 'Tamam ya uzatmayın, sildim fotoğrafı.',
            tone: 'normal'
          }
        ],
        choices: [
          {
            id: 'c2-safe-final',
            text: 'Mert’e özelden "İyi misin? İstersen ekran görüntüsünü saklayıp sınıf öğretmenimize de haber verebiliriz" yazarım.',
            nextNodeId: 'end_safe',
            quality: 'safe',
            safetyDelta: 20,
            empathyDelta: 20,
            feedbackTitle: 'Tam Koruma ve Destek',
            feedbackBody:
              'Hem zorbalığı durdurdun hem de tekrarlanması ihtimaline karşı kanıt ve yetişkin desteği seçeneğini hatırlattın.'
          },
          {
            id: 'c2-ok-final',
            text: 'Fotoğraf silindiği için konuyu kapatır, başka mesaj atmam.',
            nextNodeId: 'end_partial',
            quality: 'caution',
            safetyDelta: 10,
            empathyDelta: 10,
            feedbackTitle: 'İyi Başlangıç, Destek Eksik Kaldı',
            feedbackBody:
              'Fotoğrafın silinmesi harika, ancak Mert o an kendini hala mahcup hissediyor olabilir; kısa bir destek mesajı çok şey değiştirir.'
          }
        ]
      },
      n2_silent: {
        id: 'n2_silent',
        situationNote: 'Kimse itiraz etmeyince Batu fotoğrafı başka bir gruba da gönderdi.',
        messages: [
          {
            id: 'm7',
            sender: 'Batu',
            initials: 'BA',
            time: '16:18',
            text: 'Kimse bir şey demediğine göre sorun yok, 6-C grubuna da attım.',
            tone: 'hurtful'
          },
          {
            id: 'm8',
            sender: 'Mert',
            initials: 'ME',
            time: '16:19',
            text: 'Neden kimse yardım etmiyor? Gruptan çıkıyorum...',
            tone: 'normal'
          }
        ],
        choices: [
          {
            id: 'c2-recover',
            text: 'Hemen ekran görüntüsü alıp Mert’e özelden ulaşırım ve durumu rehber öğretmenimizle paylaşmasını öneririm.',
            nextNodeId: 'end_partial',
            quality: 'safe',
            safetyDelta: 20,
            empathyDelta: 20,
            feedbackTitle: 'Geç de Olsa Doğru Adım',
            feedbackBody:
              'Fotoğraf başka gruplara yayıldığında yetişkin desteği ve kanıt saklamak en etkili çözümdür.'
          },
          {
            id: 'c2-stay-silent',
            text: 'Bana dokunmadığı için telefonumu kapatıp oyun oynamaya geçerim.',
            nextNodeId: 'end_risky',
            quality: 'risky',
            safetyDelta: -10,
            empathyDelta: -15,
            feedbackTitle: 'Yalnız Bırakılan Arkadaş',
            feedbackBody:
              'Zorbalık karşısında herkes sessiz kaldığında hedef olan öğrenci kendini tamamen çaresiz hisseder.'
          }
        ]
      },
      n2_risky: {
        id: 'n2_risky',
        situationNote: 'Senin mesajın alay edenleri cesaretlendirdi.',
        messages: [
          {
            id: 'm9',
            sender: 'Sen',
            initials: 'SN',
            time: '16:15',
            text: 'Abartma Mert ya alt tarafı bir şaka 😂',
            isUser: true,
            tone: 'hurtful'
          },
          {
            id: 'm10',
            sender: 'Batu',
            initials: 'BA',
            time: '16:16',
            text: 'Aynen, şimdi bunun üzerine çıkartma (sticker) da yapalım!',
            tone: 'hurtful'
          }
        ],
        choices: [
          {
            id: 'c2-apologize',
            text: 'Hata yaptığımı fark edip "Yanlış anladım, gerçekten rahatsız ediciymiş. Sticker yapmayın, silelim" yazarım.',
            nextNodeId: 'end_partial',
            quality: 'safe',
            safetyDelta: 15,
            empathyDelta: 15,
            feedbackTitle: 'Hatadan Dönmek Cesaret İster',
            feedbackBody:
              'Başta yanlış tepki versen bile durumu fark edip sınırı çizmek, zorbalığın büyümesini engelleyebilir.'
          },
          {
            id: 'c2-continue',
            text: 'Sticker yapılınca ona da gülerim.',
            nextNodeId: 'end_risky',
            quality: 'risky',
            safetyDelta: -20,
            empathyDelta: -20,
            feedbackTitle: 'Zorbalığa Ortak Olmak',
            feedbackBody:
              'İzinsiz fotoğraftan çıkartma üretmek ve yaymak siber zorbalığın en yaygın ve kırıcı biçimlerinden biridir.'
          }
        ]
      },
      end_safe: {
        id: 'end_safe',
        isEnding: true,
        outcomeType: 'safe',
        outcomeTitle: 'Empatik ve Güvenli Tanık Oldun!',
        outcomeLesson:
          'Siber zorbalıkta bir kişinin bile "Bu doğru değil, silelim" demesi grubun yönünü değiştirebilir. Hem sınırı korudun hem de arkadaşına yalnız olmadığını hissettirdin.',
        situationNote: 'Senaryo tamamlandı.',
        messages: [
          {
            id: 'm-end1',
            sender: 'Mert',
            initials: 'ME',
            time: '16:20',
            text: 'Teşekkür ederim, yalnız olmadığımı bilmek beni çok rahatlattı.',
            tone: 'supportive'
          }
        ]
      },
      end_partial: {
        id: 'end_partial',
        isEnding: true,
        outcomeType: 'partial',
        outcomeTitle: 'Kısmi Çözüm: Desteği Erken Başlatabilirsin',
        outcomeLesson:
          'Durumu düzeltmek için adım attın. Unutma: zorbalık başlar başlamaz net duruş göstermek, görüntünün başka gruplara yayılmasını önler.',
        situationNote: 'Senaryo tamamlandı.',
        messages: []
      },
      end_risky: {
        id: 'end_risky',
        isEnding: true,
        outcomeType: 'risky',
        outcomeTitle: 'Dikkat: Zorbalık Büyüdü',
        outcomeLesson:
          'Sessiz kalmak veya alaya katılmak zorbalığı durdurmaz. "Farklı Seçimle Tekrar Dene" butonuna tıklayarak güvenli tanık olmayı deneyebilirsin.',
        situationNote: 'Senaryo tamamlandı.',
        messages: []
      }
    }
  },
  {
    id: 'sc-game-chat',
    number: 2,
    title: 'Çevrimiçi Takım Oyununda Hakaret',
    platform: 'Oyun İçi Sohbet',
    role: 'Hedef',
    duration: '3 dk',
    image: sceneOnlineGameImg,
    imageAlt: 'Bilgisayar başında kulaklıkla oyun oynayan ortaokul öğrencisi',
    summary:
      'Sevdiğin çevrimiçi takım oyununda son raundu kaybettiğiniz için aynı takımdaki bir oyuncu sana küfürlü ve kırıcı mesajlar yazıyor.',
    startNodeId: 'g1',
    nodes: {
      g1: {
        id: 'g1',
        situationNote: 'Maç biter bitmez takım sohbet penceresinde sert mesajlar beliriyor.',
        messages: [
          {
            id: 'gm1',
            sender: 'KralOyuncu99',
            initials: 'KO',
            time: '19:40',
            text: 'Senin yüzünden kaybettik! Ne kadar beceriksizsin, bir daha bu oyuna girme!',
            tone: 'hurtful'
          },
          {
            id: 'gm2',
            sender: 'KralOyuncu99',
            initials: 'KO',
            time: '19:41',
            text: 'Herkese senin hesabını yazacağım, kimse seni takımına almasın.',
            tone: 'hurtful'
          }
        ],
        choices: [
          {
            id: 'gc1-safe',
            text: 'Cevap yazmadan mesajın ekran görüntüsünü alırım, oyuncuyu sessize alıp (mute) oyun içi şikayet butonundan bildiririm.',
            nextNodeId: 'g2_safe',
            quality: 'safe',
            safetyDelta: 30,
            empathyDelta: 20,
            feedbackTitle: 'Soğukkanlı Oyuncu Stratejisi',
            feedbackBody:
              'Zorbalık yapan kişi senin sinirlenip karşılık vermeni bekler. Karşılık vermeden kanıt alıp engellemek kontrolü tamamen sende tutar.'
          },
          {
            id: 'gc1-risky',
            text: 'Aynı sertlikte ben de ona kötü sözler yazarım ki ezilmediğimi görsün.',
            nextNodeId: 'g2_retaliate',
            quality: 'risky',
            safetyDelta: -20,
            empathyDelta: -10,
            feedbackTitle: 'Karşılıklı Hakaret Seni de Riske Atar',
            feedbackBody:
              'Karşılık verdiğinde kavga büyür ve oyun yöneticileri iki hesabı da ceza/askıya alma listesine alabilir.'
          },
          {
            id: 'gc1-caution',
            text: 'Çok üzülürüm ve bir daha bu oyunu oynamamaya karar verip bilgisayarı kapatırım.',
            nextNodeId: 'g2_quit',
            quality: 'caution',
            safetyDelta: 5,
            empathyDelta: 5,
            feedbackTitle: 'Oyundan Uzaklaşmak İyi Ama Raporlama Eksik',
            feedbackBody:
              'Mola vermek iyi bir fikir; ancak zorba oyuncuyu bildirmediğinde başka oyunculara da aynı şeyi yapmaya devam eder.'
          }
        ]
      },
      g2_safe: {
        id: 'g2_safe',
        situationNote: 'Oyuncuyu sessize alıp bildirdin. Şimdi oyun davetleri kutunda tanımadığın bir kullanıcıdan arkadaşlık isteği var.',
        messages: [
          {
            id: 'gm3',
            sender: 'Sistem',
            initials: 'Sİ',
            time: '19:42',
            text: 'KralOyuncu99 sessize alındı ve moderasyon ekibine bildirildi.',
            tone: 'supportive'
          }
        ],
        choices: [
          {
            id: 'gc2-safe',
            text: 'Tanımadığım hesapların isteklerini reddederim ve yaşadığım bu olayı aileme veya güvendiğim bir büyüğüme anlatırım.',
            nextNodeId: 'g_end_safe',
            quality: 'safe',
            safetyDelta: 20,
            empathyDelta: 20,
            feedbackTitle: 'Harika Güvenlik Refleksi',
            feedbackBody:
              'Çevrimiçi oyunlarda gizlilik ayarlarını kapalı tutmak ve rahatsız edici durumları aileyle paylaşmak seni güvende tutar.'
          },
          {
            id: 'gc2-accept',
            text: 'Belki özür dileyecektir diye tanımadığım yeni isteği kabul ederim.',
            nextNodeId: 'g_end_partial',
            quality: 'risky',
            safetyDelta: -10,
            empathyDelta: 0,
            feedbackTitle: 'Yan Hesap Riski',
            feedbackBody:
              'Engellenen kişiler bazen farklı bir hesapla tekrar ulaşmaya çalışabilir. Tanımadığın istekleri kabul etmemek en doğrusudur.'
          }
        ]
      },
      g2_retaliate: {
        id: 'g2_retaliate',
        situationNote: 'Karşılıklı hakaret sonrası sohbet tamamen kontrolden çıktı.',
        messages: [
          {
            id: 'gm4',
            sender: 'Sen',
            initials: 'SN',
            time: '19:42',
            text: 'Asıl sen oynamayı bilmiyorsun!',
            isUser: true,
            tone: 'hurtful'
          },
          {
            id: 'gm5',
            sender: 'Sistem',
            initials: 'Sİ',
            time: '19:43',
            text: 'Uyarı: Sohbet kurallarını ihlal eden mesajlar nedeniyle hesabınız 24 saat sohbet kısıtlaması aldı.',
            tone: 'hurtful'
          }
        ],
        choices: [
          {
            id: 'gc2-learn',
            text: 'Durup nefes alırım, ekran görüntüsü alıp oyuncuyu engellerim ve aileme durumu anlatırım.',
            nextNodeId: 'g_end_partial',
            quality: 'safe',
            safetyDelta: 15,
            empathyDelta: 15,
            feedbackTitle: 'Doğru Yola Dönüş',
            feedbackBody:
              'Öfkeyle yazılan mesajların seni de zor durumda bırakabileceğini deneyimledin. Sessize al + Bildir her zaman en akıllıca yoldur.'
          }
        ]
      },
      g2_quit: {
        id: 'g2_quit',
        situationNote: 'Bilgisayarı kapattın ama olay aklında kaldı.',
        messages: [],
        choices: [
          {
            id: 'gc2-tell',
            text: 'Ertesi gün oyunu açıp o oyuncuyu engeller, durumu anneme/babama anlatırım.',
            nextNodeId: 'g_end_safe',
            quality: 'safe',
            safetyDelta: 20,
            empathyDelta: 15,
            feedbackTitle: 'Paylaşmak Yükü Hafifletir',
            feedbackBody:
              'Başkalarının kötü davranışı senin suçun değildir. Ailenle paylaşmak kendini çok daha güvende hissetmeni sağlar.'
          }
        ]
      },
      g_end_safe: {
        id: 'g_end_safe',
        isEnding: true,
        outcomeType: 'safe',
        outcomeTitle: 'Oyunda Kontrol Sende!',
        outcomeLesson:
          'Oyunlarda hata yapmak çok doğaldır; kimsenin sana hakaret etme hakkı yoktur. Karşılık vermeden kanıt almak, engellemek ve güvendiğin yetişkinle paylaşmak en güvenli yoldur.',
        situationNote: 'Senaryo tamamlandı.',
        messages: []
      },
      g_end_partial: {
        id: 'g_end_partial',
        isEnding: true,
        outcomeType: 'partial',
        outcomeTitle: 'Önemli Bir Ders Çıkardın',
        outcomeLesson:
          'Kışkırtıcı mesajlara cevap vermek yerine sessize alma ve bildirme araçlarını kullanmak seni hem duygusal olarak hem de hesap güvenliği açısından korur.',
        situationNote: 'Senaryo tamamlandı.',
        messages: []
      }
    }
  },
  {
    id: 'sc-fake-account',
    number: 3,
    title: 'Sahte Hesap ve Kırıcı Yorumlar',
    platform: 'Sosyal Medya Yorumları',
    role: 'Tanık',
    duration: '3 dk',
    image: sceneTrustedAdultImg,
    imageAlt: 'Güvendiği bir yetişkine tableti gösterip konuşan ortaokul öğrencisi',
    summary:
      'Okulundan bir öğrencinin paylaştığı resim çalışmasının altına sahte bir hesaptan "çok çirkin olmuş, yeteneksiz" gibi kırıcı yorumlar yazılıyor.',
    startNodeId: 'f1',
    nodes: {
      f1: {
        id: 'f1',
        situationNote: 'Yorumlarda anonim bir hesap üst üste kırıcı mesajlar bırakmış.',
        messages: [
          {
            id: 'fm1',
            sender: '@gizli_elestirmen',
            initials: 'Gİ',
            time: '20:05',
            text: 'Bu resmi 1. sınıf öğrencisi bile daha güzel çizerdi, sil bence rezil olma.',
            tone: 'hurtful'
          },
          {
            id: 'fm2',
            sender: 'Elif (Arkadaşın)',
            initials: 'EL',
            time: '20:07',
            text: 'Günlerdir uğraşmıştım, neden böyle yazıyorlar bilmiyorum...',
            tone: 'normal'
          }
        ],
        choices: [
          {
            id: 'fc1-safe',
            text: 'Elif’in resmini öven destekleyici bir yorum yazarım, sahte hesabı "Zorbalık/Taciz" olarak şikayet ederim ve Elif’e yorumları kapatma seçeneğini hatırlatırım.',
            nextNodeId: 'f_end_safe',
            quality: 'safe',
            safetyDelta: 30,
            empathyDelta: 35,
            feedbackTitle: 'Pozitif Dijital Ayak İzi',
            feedbackBody:
              'Tek bir destekleyici yorum, sahte bir hesabın verdiği zararı büyük ölçüde dengeler. Şikayet etmek ise platformun o hesabı incelemesini sağlar.'
          },
          {
            id: 'fc1-argue',
            text: 'Sahte hesabın profiline gidip ben de ona hakaret ederek kavga çıkarırım.',
            nextNodeId: 'f_end_risky',
            quality: 'risky',
            safetyDelta: -15,
            empathyDelta: 0,
            feedbackTitle: 'Sahte Hesaplarla Tartışmak Tuzaktır',
            feedbackBody:
              'Anonim zorba hesaplar dikkat çekmek ve tartışma büyütmek ister. Onlara cevap vermek yerine doğrudan şikayet etmek ve mağduru desteklemek çok daha etkilidir.'
          },
          {
            id: 'fc1-wait',
            text: 'Yorumu görüp üzülürüm ama Elif’i daha çok hatırlatmamak için hiçbir şey yapmam.',
            nextNodeId: 'f_end_partial',
            quality: 'caution',
            safetyDelta: 5,
            empathyDelta: 10,
            feedbackTitle: 'İyi Niyetli Ama Eksik Adım',
            feedbackBody:
              'Elif o an desteğe ihtiyaç duyuyor. Kırıcı yorumdan söz etmeden bile "Resmin harika olmuş, ellerine sağlık" yazmak ona büyük güç verir.'
          }
        ]
      },
      f_end_safe: {
        id: 'f_end_safe',
        isEnding: true,
        outcomeType: 'safe',
        outcomeTitle: 'Harika Destek ve Akıllı Müdahale!',
        outcomeLesson:
          'Sahte hesapların arkasına saklanan kişilerle tartışmaya girmek yerine platforma bildirmek ve arkadaşını açıkça desteklemek en sağlıklı davranıştır.',
        situationNote: 'Senaryo tamamlandı.',
        messages: [
          {
            id: 'fm3',
            sender: 'Elif',
            initials: 'EL',
            time: '20:10',
            text: 'Güzel yorumun çok iyi geldi! Hesabı ben de engelledim ve anneme gösterdim.',
            tone: 'supportive'
          }
        ]
      },
      f_end_risky: {
        id: 'f_end_risky',
        isEnding: true,
        outcomeType: 'risky',
        outcomeTitle: 'Tartışma Büyüdü, Asıl Sorun Çözülmedi',
        outcomeLesson:
          'Zorbalık yapan anonim hesaplara küfür veya hakaretle karşılık vermek seni de kural ihlaline sokar. En doğrusu şikayet + destek adımıdır.',
        situationNote: 'Senaryo tamamlandı.',
        messages: []
      },
      f_end_partial: {
        id: 'f_end_partial',
        isEnding: true,
        outcomeType: 'partial',
        outcomeTitle: 'Bir Adım Daha Atabilirsin',
        outcomeLesson:
          'Güzel bir söz söylemekten çekinme! Birinin emeğini takdir eden tek bir mesaj bile zorbalığın etkisini kırar.',
        situationNote: 'Senaryo tamamlandı.',
        messages: []
      }
    }
  },
  {
    id: 'sc-dm-pressure',
    number: 4,
    title: 'Özel Mesajda Bilgi ve Şifre Baskısı',
    platform: 'Özel Mesaj (DM)',
    role: 'Hedef',
    duration: '3 dk',
    image: heroDigitalShieldImg,
    imageAlt: 'Dijital güvenlik kalkanıyla korunan bilgisayar başındaki öğrenci',
    summary:
      'İnternetten yeni tanıştığını söyleyen biri, "Gerçekten güveniyorsan okulunu, ev adresini veya oyun şifreni paylaş, yoksa seni gruptan atarım" diye baskı yapıyor.',
    startNodeId: 'd1',
    nodes: {
      d1: {
        id: 'd1',
        situationNote: 'Bilinmeyen bir hesaptan özel mesaj geldi ve ısrar artıyor.',
        messages: [
          {
            id: 'dm1',
            sender: 'Eren_Pro',
            initials: 'EP',
            time: '17:30',
            text: 'Sana ücretsiz oyun elması göndereceğim ama önce şifreni ve telefon numaranı yazman lazım.',
            tone: 'hurtful'
          },
          {
            id: 'dm2',
            sender: 'Eren_Pro',
            initials: 'EP',
            time: '17:31',
            text: 'Yazmazsan herkesin içinde korkak olduğunu söyleyeceğim!',
            tone: 'hurtful'
          }
        ],
        choices: [
          {
            id: 'dc1-safe',
            text: 'Hiçbir kişisel bilgi veya şifre vermem. Mesajın ekran görüntüsünü alır, kullanıcıyı engeller ve hemen aileme/öğretmenime gösteririm.',
            nextNodeId: 'd_end_safe',
            quality: 'safe',
            safetyDelta: 35,
            empathyDelta: 15,
            feedbackTitle: 'Dijital Kalkan Devrede!',
            feedbackBody:
              'Ödül vaadi veya "korkak derim" gibi tehditler çevrimiçi manipülasyondur. Şifre, adres, telefon gibi bilgiler asla paylaşılmaz.'
          },
          {
            id: 'dc1-partial',
            text: 'Şifremi vermem ama tehdit ettiği için sadece okul adımı söylerim.',
            nextNodeId: 'd_end_risky',
            quality: 'risky',
            safetyDelta: -25,
            empathyDelta: 0,
            feedbackTitle: 'Kişisel Bilgiler Parça Parça da Paylaşılmaz',
            feedbackBody:
              'Okul adı, adres veya fotoğraf gibi kişisel bilgiler gerçek hayattaki güvenliğini riske atar. Tehdit karşısında asla taviz verme.'
          }
        ]
      },
      d_end_safe: {
        id: 'd_end_safe',
        isEnding: true,
        outcomeType: 'safe',
        outcomeTitle: 'Kişisel Bilgilerini Başarıyla Korudun!',
        outcomeLesson:
          'Hiçbir gerçek arkadaş veya oyun yöneticisi senden şifreni istemez ve seni tehdit etmez. Baskı gördüğünde ekran görüntüsü + engelle + yetişkine bildir üçlüsünü uygula.',
        situationNote: 'Senaryo tamamlandı.',
        messages: []
      },
      d_end_risky: {
        id: 'd_end_risky',
        isEnding: true,
        outcomeType: 'risky',
        outcomeTitle: 'Güvenlik Riski Oluştu!',
        outcomeLesson:
          'Tehdit veya "korkak" etiketi baskısı altında hiçbir kişisel bilgini paylaşma. Tekrar deneyerek güvenli seçeneği uygula.',
        situationNote: 'Senaryo tamamlandı.',
        messages: []
      }
    }
  },
  {
    id: 'sc-empathy-reverse',
    number: 5,
    title: 'Ters Perspektif: "Sadece Şaka Yapmıştım"',
    platform: 'Sınıf Sohbet Grubu',
    role: 'Empati Perspektifi',
    duration: '3 dk',
    image: sceneGroupChatImg,
    imageAlt: 'Birbirini dinleyen ve empati kuran öğrenciler',
    summary:
      'Bazen farkında olmadan yazdığımız bir söz karşı tarafı incitebilir. Bu senaryoda kendi yazdığın bir mesajın arkadaşında nasıl bir etki bıraktığını deneyimliyorsun.',
    startNodeId: 'e1',
    nodes: {
      e1: {
        id: 'e1',
        situationNote: 'Dün akşam gruba "Ali’nin gözlüğü de iyice şişe dibi olmuş :D" yazmıştın. Bugün Ali okulda çok sessiz ve sana özelden yazıyor.',
        messages: [
          {
            id: 'em1',
            sender: 'Sen (Dün)',
            initials: 'SN',
            time: 'Dün',
            text: 'Ali’nin gözlüğü de iyice şişe dibi olmuş :D',
            isUser: true,
            tone: 'hurtful'
          },
          {
            id: 'em2',
            sender: 'Ali',
            initials: 'AL',
            time: '12:15',
            text: 'Dün grupta yazdığın mesajdan sonra herkes bana aynı şeyi söylüyor. Çok kırıldım.',
            tone: 'normal'
          }
        ],
        choices: [
          {
            id: 'ec1-safe',
            text: 'İçtenlikle özür dilerim: "Seni kırdığım için çok üzgünüm Ali, şaka sanmıştım ama yanılmışım. Gruptaki mesajı da sileceğim."',
            nextNodeId: 'e_end_safe',
            quality: 'safe',
            safetyDelta: 25,
            empathyDelta: 35,
            feedbackTitle: 'Gerçek Empati ve Sorumluluk',
            feedbackBody:
              'Birini kırdığımızı fark ettiğimizde "abartıyorsun" demek yerine duygusunu kabul edip özür dilemek olgun bir dijital vatandaşlık davranışıdır.'
          },
          {
            id: 'ec1-risky',
            text: '"Amma alıngansın ya, şaka yaptık sadece!" yazarım.',
            nextNodeId: 'e_end_risky',
            quality: 'risky',
            safetyDelta: -10,
            empathyDelta: -25,
            feedbackTitle: 'Niyet İyi Olsa Bile Etki Kırıcıdır',
            feedbackBody:
              'Dış görünüşle ilgili alay etmek, şaka amacıyla yapılsa bile karşı tarafı incitiyorsa artık şaka değil, kırıcı bir davranıştır.'
          }
        ]
      },
      e_end_safe: {
        id: 'e_end_safe',
        isEnding: true,
        outcomeType: 'safe',
        outcomeTitle: 'Empati Köprüsü Kuruldu!',
        outcomeLesson:
          'Mesajı "Gönder" tuşuna basmadan önce 5 saniye düşün: "Bunu yüz yüze söylesem veya bana yazılsa nasıl hissederdim?"',
        situationNote: 'Senaryo tamamlandı.',
        messages: [
          {
            id: 'em3',
            sender: 'Ali',
            initials: 'AL',
            time: '12:17',
            text: 'Böyle söylemen beni çok mutlu etti, teşekkür ederim.',
            tone: 'supportive'
          }
        ]
      },
      e_end_risky: {
        id: 'e_end_risky',
        isEnding: true,
        outcomeType: 'risky',
        outcomeTitle: 'Empati Fırsatı Kaçtı',
        outcomeLesson:
          'Karşı taraf üzüldüğünü belirttiğinde onu "alınganlıkla" suçlamak kırgınlığı derinleştirir. Özür dileyip hatayı düzeltmek her zaman daha güçlüdür.',
        situationNote: 'Senaryo tamamlandı.',
        messages: []
      }
    }
  }
];

export const DETECTIVE_CASES: DetectiveCase[] = [
  {
    id: 'dc-1',
    number: 1,
    platform: 'Arkadaş Grubu Sohbeti',
    sender: 'Arda',
    message: 'Kanka kalecilikten emekli olma vaktin gelmiş 😂 Ama yarınki maçta yine sensiz olmaz!',
    context: 'İki yakın arkadaş okul maçından sonra şakalaşıyor, ikisi de gülüyor ve birbirine destek oluyor.',
    reaction: 'Karşı taraf "Yarın görürsün kurtarışlarımı 😄" diye gülerek yanıt verdi.',
    correctType: 'joke',
    criteria: {
      intent: 'Zarar verme amacı yok, samimi takdir içeriyor.',
      repetition: 'Tekrarlayan bir aşağılama yok.',
      harm: 'Her iki taraf da mutlu ve eşit konumda.'
    },
    explanation: 'Karşılıklı rıza varsa ve kimse incinmiyorsa bu sağlıklı bir arkadaşça şakalaşmadır.'
  },
  {
    id: 'dc-2',
    number: 2,
    platform: 'Sınıf Sohbet Grubu',
    sender: 'Bilinmeyen / 3 Kişi',
    message: 'Yeni gelen öğrencinin aksanı ne kadar komik, ses kaydını alıp gruba atalım da gülelim.',
    context: 'Bir haftadır yeni öğrencinin konuşma biçimiyle grup içinde sürekli alay ediliyor.',
    reaction: 'Öğrenci gruptan çıktı ama diğerleri başka yerlerde paylaşmaya devam etti.',
    correctType: 'cyberbullying',
    criteria: {
      intent: 'Kasıtlı olarak küçük düşürme amacı var.',
      repetition: 'Bir haftadır sürüyor ve dijital ortamda yayılıyor.',
      harm: 'Güç dengesizliği (grup vs. tek kişi) ve belirgin üzüntü var.'
    },
    explanation: 'Kasıtlı, tekrarlayan ve bir kişiyi küçük düşürmeyi hedefleyen dijital davranışlar siber zorbalıktır.'
  },
  {
    id: 'dc-3',
    number: 3,
    platform: 'Proje Grubu Sohbeti',
    sender: 'Selin',
    message: 'Bence sunum kapağını mavi yapmayalım, yazılar okunmuyor. Yeşil daha iyi olur.',
    context: 'Fen projesi ödevi için iki öğrenci tasarım konusunda farklı düşünüyor.',
    reaction: 'Diğer öğrenci "Haklı olabilirsin, bir de yeşil deneyelim" dedi.',
    correctType: 'conflict',
    criteria: {
      intent: 'Kişiye değil, fikre yönelik bir öneri.',
      repetition: 'Hakaret veya dışlama yok.',
      harm: 'Saygılı fikir ayrılığı.'
    },
    explanation: 'Farklı fikirlere sahip olmak zorbalık değildir; hakaret içermediği sürece normal bir tartışmadır.'
  },
  {
    id: 'dc-4',
    number: 4,
    platform: 'Sosyal Medya Hikayesi',
    sender: '@6b_dedikodu',
    message: 'Okulun en garip giyinen öğrencisini oyluyoruz! Yorumlara isim yazın.',
    context: 'Okul öğrencilerini hedef alan anonim bir anket açılmış.',
    reaction: 'Adı yazılan öğrenciler okula gelmek istemediklerini söyledi.',
    correctType: 'cyberbullying',
    criteria: {
      intent: 'Başkalarını utandırmak için kasıtlı hazırlanmış.',
      repetition: 'Herkese açık kalıcı oylama.',
      harm: 'Ciddi psikolojik baskı ve dışlanma yaratıyor.'
    },
    explanation: 'Anonim anketlerle insanları oylamak ve küçük düşürmek ağır bir siber zorbalık türüdür.'
  },
  {
    id: 'dc-5',
    number: 5,
    platform: 'Oyun Takım Sohbeti',
    sender: 'Emir & Berk',
    message: 'Kaan’ı oyuna almayalım, kimse ona cevap vermesin, sesli odadan da atın.',
    context: 'Sınıf arkadaşları Kaan’ı bilerek tüm dijital gruplardan dışlamak için anlaşıyor.',
    reaction: 'Kaan "Neden beni atıyorsunuz?" diye sorduğunda kimse yanıt vermedi.',
    correctType: 'cyberbullying',
    criteria: {
      intent: 'Kasıtlı dışlama (sosyal izolasyon) planı.',
      repetition: 'Birden fazla dijital ortamda sürüyor.',
      harm: 'Kasıtlı dışlanma duygusal zarar verir.'
    },
    explanation: 'Bir kişiyi kasıtlı olarak çevrimiçi gruplardan dışlamak (dışlayıcı zorbalık) da siber zorbalıktır.'
  },
  {
    id: 'dc-6',
    number: 6,
    platform: 'Özel Mesaj',
    sender: 'Deniz',
    message: 'Dünkü oyunda çok sinirlenip sana sert çıktım ama benim hatamdı, kusura bakma.',
    context: 'Dünkü küçük bir tartışmadan sonra taraflardan biri özür diliyor.',
    reaction: 'Karşı taraf "Sorun değil, unutalım gitsin" dedi.',
    correctType: 'conflict',
    criteria: {
      intent: 'Anlaşmazlığı çözme niyeti var.',
      repetition: 'Tek seferlik bir gerilim onarılmış.',
      harm: 'Zarar verme devam etmiyor.'
    },
    explanation: 'Tek seferlik tartışmalar özür ve iletişimle çözüldüğünde siber zorbalık sayılmaz.'
  }
];

export const BADGES: BadgeItem[] = [
  {
    id: 'badge-witness',
    title: 'Empatik Tanık',
    description: 'Grup sohbeti veya sosyal medya senaryolarında arkadaşını yalnız bırakmadın.',
    requirementText: 'Senaryo 1 veya 3’ü güvenli sonuçla tamamla'
  },
  {
    id: 'badge-gamer',
    title: 'Soğukkanlı Oyuncu',
    description: 'Oyun içi kışkırtmalara öfkeyle karşılık vermeden güvenli kontrolü sağladın.',
    requirementText: 'Senaryo 2’yi güvenli sonuçla tamamla'
  },
  {
    id: 'badge-privacy',
    title: 'Gizlilik Koruyucu',
    description: 'Şifre ve kişisel bilgi baskısına karşı dijital sınırlarını korudun.',
    requirementText: 'Senaryo 4’ü güvenli sonuçla tamamla'
  },
  {
    id: 'badge-detective',
    title: 'Mesaj Dedektifi',
    description: 'Şaka, anlaşmazlık ve siber zorbalık arasındaki farkı başarıyla ayırt ettin.',
    requirementText: 'Mesaj Dedektifinde en az 5/6 doğru yap'
  },
  {
    id: 'badge-shield',
    title: '4 Adım Kalkan Uzmanı',
    description: 'Dur, Kanıt Al, Engelle/Bildir ve Yetişkinle Paylaş pratiğini eksiksiz tamamladın.',
    requirementText: 'Kalkan Pratiği simülasyonunu bitir'
  }
];
