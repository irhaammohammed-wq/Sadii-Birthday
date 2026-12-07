
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './App.css';

const screens = [
  'Welcome',
  'Birthday Reveal',
  'A Little Surprise',
  'The Sadii Collection',
  'A Personal Letter',
  'Birthday Wishes',
];

const photos = [
  { file: 'photo1.jpg', className: 'scrap-left', caption: '♡' },
  { file: 'photo3.jpg', className: 'scrap-right', caption: '♡' },
  { file: 'photo4.jpg', className: 'scrap-bottom-left', caption: 'Lovely as always ♡' },
  { file: 'photo5.jpg', className: 'scrap-bottom-right', caption: '♡' },
  { file: 'photo2.jpg', className: 'scrap-centre', caption: 'Simply beautiful ♡' },
];

function App() {
  const [page, setPage] = useState(0);
  const [giftOpened, setGiftOpened] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [candlesLit, setCandlesLit] = useState(true);

  const openGift = () => {
    if (giftOpened) return;
    setGiftOpened(true);
    setTimeout(() => setPage(1), 1700);
  };

  return (
    <main className="app">
      <div className="hearts">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${(i % 9) * 1.4}s`,
          }}>♡</span>
        ))}
      </div>

      <div className="progress">
        {screens.map((screen, i) => (
          <span key={screen} className={i <= page ? 'active' : ''} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.section
          className="screen"
          key={page}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -25 }}
          transition={{ duration: 0.6 }}
        >
          {page === 0 && (
            <>
              <p className="eyebrow">A LITTLE SOMETHING FOR YOU ♡</p>
              <h1 className="welcome-title">
                Hey, Sadiya Sultana<span>!</span>
              </h1>
              <p className="subtitle">
                Someone has prepared a little surprise for you...
              </p>

              <motion.div
                className="gift"
                onClick={openGift}
                whileHover={!giftOpened ? { scale: 1.06 } : {}}
                whileTap={!giftOpened ? { scale: 0.95 } : {}}
              >
                <motion.div
                  className="gift-lid"
                  animate={giftOpened ? { y: -120, rotate: -25, opacity: 0 } : {}}
                  transition={{ duration: 0.7 }}
                >
                  <div className="gift-bow" />
                </motion.div>
                <div className="gift-box">
                  <div className="gift-ribbon" />
                </div>
                <div className="gift-shadow" />
              </motion.div>

              <p className="tap-hint">
                {giftOpened
                  ? 'A little surprise is on its way... ♡'
                  : 'Tap the gift to open it ♡'}
              </p>
            </>
          )}

          {page === 1 && (
            <div className="reveal-screen">
              <p className="eyebrow">A DAY AS SPECIAL AS YOU ♡</p>
              <h1>
                Happy 20th<br />
                Birthday,<br />
                <span>Sadiya Sultana!</span>
              </h1>
              <p className="subtitle">
                Today is all about celebrating you, your beautiful heart,
                and all the happiness you deserve.
              </p>
              <button className="continue-button" onClick={() => setPage(2)}>
                Continue ♡
              </button>
            </div>
          )}

          {page === 2 && (
            <div className="surprise-screen">
              <p className="eyebrow">THREE THINGS I ADMIRE ABOUT YOU ♡</p>
              <h1>What makes you <span>you.</span></h1>

              <div className="qualities">
                <div className="quality">
                  <span className="quality-icon">♡</span>
                  <h2>Your nature</h2>
                  <p>There is something genuinely special about the way you are.</p>
                </div>
                <div className="quality">
                  <span className="quality-icon">✿</span>
                  <h2>Your kindness</h2>
                  <p>Your kind heart is one of the things I admire most.</p>
                </div>
                <div className="quality">
                  <span className="quality-icon">✧</span>
                  <h2>Your attitude</h2>
                  <p>That unmistakable attitude of yours makes you, well, YOU.</p>
                </div>
              </div>

              <p className="subtitle">
                Never feel the need to change the beautiful person you are.
              </p>
              <button className="continue-button" onClick={() => setPage(3)}>
                One more little thing ♡
              </button>
            </div>
          )}

          {page === 3 && (
            <div className="gallery-screen">
              <p className="eyebrow">A SPECIAL LITTLE CORNER ♡</p>
              <h1 className="gallery-title">The Sadii <span>Collection</span></h1>
              <p className="gallery-subtitle">
                A little world filled with your beautiful moments.
              </p>

              <div className="scrapbook-board">
                {photos.map((photo, i) => (
                  <motion.div
                    key={photo.file}
                    className={`scrap-photo ${photo.className}`}
                    initial={{ opacity: 0, scale: 0.8, y: 25 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.15, duration: 0.7 }}
                    onClick={() => setSelectedPhoto(photo.file)}
                    style={{ cursor: 'pointer' }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <img src={`/photos/${photo.file}`} alt="Sadiya Sultana" />
                    <span>{photo.caption}</span>
                  </motion.div>
                ))}

                <span className="scrap-decoration decoration-one">✿</span>
                <span className="scrap-decoration decoration-two">♡</span>
                <span className="scrap-decoration decoration-three">✧</span>
                <span className="scrap-decoration decoration-four">✿</span>
              </div>

              <p className="gallery-footer">Tap a photo to see it up close ♡</p>
              <button className="continue-button" onClick={() => setPage(4)}>
                There's more for you ♡
              </button>
            </div>
          )}

          {page === 4 && (
            <div className="upcoming-screen">
              <p className="eyebrow">A LETTER FROM MY HEART ♡</p>
              <h1>A little something <span>for you.</span></h1>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{
                  maxWidth: '650px',
                  margin: '25px auto',
                  padding: '30px',
                  background: 'rgba(255, 248, 238, 0.94)',
                  color: '#49332f',
                  borderRadius: '12px',
                  boxShadow: '0 15px 45px rgba(0,0,0,0.16)',
                  textAlign: 'left',
                  lineHeight: 1.9,
                  fontFamily: 'Georgia, serif',
                }}
              >
                <p style={{ fontSize: '19px', marginBottom: '18px' }}>
                  Hey, my precious bestie,
                </p>
                <p>
                  You are someone so close to me, and I honestly feel that
                  I can never have a friend quite like you.
                </p>
                <p>
                  On your special day, I wish you the happiest 20th birthday.
                  May Allah grant you good health, a long and happy life,
                  and make every one of your dreams come true.
                </p>
                <p>
                  May you always have reasons to smile. Be happy, keep smiling,
                  and never stop being your wonderful self.
                </p>
                <p>
                  I hope this new chapter brings you beautiful opportunities,
                  unforgettable memories, and all the happiness your heart deserves.
                </p>
                <p style={{ marginTop: '22px' }}>
                  Happy Birthday, Sadiya Sultana. ♡
                </p>
                <p style={{
                  textAlign: 'right',
                  fontStyle: 'italic',
                  marginTop: '20px',
                  color: '#a66b75',
                }}>
                  With lots of love ♡
                </p>
              </motion.div>

              <button className="continue-button" onClick={() => setPage(5)}>
                One last surprise ♡
              </button>
            </div>
          )}

          {page === 5 && (
            <div className="final-screen" style={{
              maxWidth: '700px',
              margin: '0 auto',
              padding: '15px',
              textAlign: 'center',
            }}>
              <motion.div
                initial={{ scale: 0, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', duration: 1 }}
                style={{ fontSize: '55px', marginBottom: '10px' }}
              >
                ✨
              </motion.div>

              <p className="eyebrow">A WISH FOR YOUR 20TH YEAR ♡</p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                style={{ lineHeight: 1.25 }}
              >
                Happy Birthday,<br />
                <span>Sadiya Sultana!</span>
              </motion.h1>

              <motion.div
                className="birthday-cake"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                style={{
                  margin: '35px auto 25px',
                  width: '230px',
                  position: 'relative',
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '25px',
                  height: '55px',
                  alignItems: 'flex-end',
                }}>
                  {[1, 2, 3].map((candle) => (
                    <div key={candle} style={{
                      width: '9px',
                      height: '45px',
                      background: '#f1c5cf',
                      borderRadius: '4px 4px 2px 2px',
                      position: 'relative',
                    }}>
                      <motion.span
                        animate={candlesLit
                          ? { scale: [1, 1.15, 0.9, 1], opacity: [1, 0.8, 1] }
                          : { opacity: 0, scale: 0 }}
                        transition={{ repeat: Infinity, duration: 0.7 }}
                        style={{
                          position: 'absolute',
                          top: '-18px',
                          left: '-3px',
                          width: '15px',
                          height: '20px',
                          borderRadius: '50% 50% 45% 45%',
                          background: 'radial-gradient(circle, #fff6bd 5%, #ffc46c 55%, #f18b59 100%)',
                          filter: 'drop-shadow(0 0 8px #ffc46c)',
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div style={{
                  height: '65px',
                  background: 'linear-gradient(180deg, #f8d8dc, #d995a8)',
                  borderRadius: '12px 12px 8px 8px',
                  position: 'relative',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.18)',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '0',
                    left: 0,
                    right: 0,
                    height: '15px',
                    background: '#fff0e8',
                    borderRadius: '50%',
                  }} />
                  <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: 0,
                    right: 0,
                    textAlign: 'center',
                    color: '#8b5260',
                    fontFamily: 'Georgia, serif',
                    fontSize: '19px',
                  }}>
                    20 ♡
                  </div>
                </div>

                <div style={{
                  height: '15px',
                  width: '250px',
                  marginLeft: '-10px',
                  background: '#f4c7cf',
                  borderRadius: '50%',
                  boxShadow: '0 8px 15px rgba(0,0,0,0.2)',
                }} />
              </motion.div>

              <button
                onClick={() => setCandlesLit(!candlesLit)}
                style={{
                  border: '1px solid rgba(255,255,255,0.45)',
                  borderRadius: '30px',
                  padding: '10px 22px',
                  background: 'rgba(255,255,255,0.12)',
                  color: '#fff4ee',
                  cursor: 'pointer',
                  marginBottom: '25px',
                  fontSize: '14px',
                }}
              >
                {candlesLit ? 'Make a wish & blow out the candles ♡' : 'Light the candles again ✨'}
              </button>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="subtitle"
                style={{ maxWidth: '560px', margin: '0 auto 20px', lineHeight: 1.9 }}
              >
                May Allah fill your life with endless happiness, protect your
                beautiful smile, and grant you everything your heart wishes for.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: '19px',
                  lineHeight: 1.8,
                  color: '#f5d6dd',
                  margin: '25px auto',
                  maxWidth: '520px',
                }}
              >
                No matter where life takes us, you'll always be someone
                I'll be grateful to have met. ♡
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: '23px',
                  color: '#f5cbd6',
                  marginTop: '30px',
                }}
              >
                Happy Birthday, Sadiya Sultana ♡
              </motion.div>

              <div style={{
                fontSize: '24px',
                letterSpacing: '12px',
                marginTop: '20px',
              }}>
                ♡ ✧ ♡
              </div>
            </div>
          )}
        </motion.section>
      </AnimatePresence>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background: 'rgba(25, 15, 15, 0.94)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '25px',
            }}
          >
            <motion.img
              src={`/photos/${selectedPhoto}`}
              alt="Sadiya Sultana"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              style={{
                maxWidth: '90vw',
                maxHeight: '85vh',
                objectFit: 'contain',
                border: '9px solid #fff8ee',
                borderRadius: '4px',
                boxShadow: '0 20px 70px rgba(0,0,0,0.5)',
              }}
            />
            <button
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo"
              style={{
                position: 'absolute',
                top: '25px',
                right: '25px',
                border: 'none',
                background: 'transparent',
                color: '#fff8ee',
                fontSize: '32px',
                cursor: 'pointer',
              }}
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {page > 0 && page < 5 && (
        <nav className="navigation">
          <button onClick={() => setPage(p => p - 1)}>← Back</button>
          <span>{page + 1} / {screens.length}</span>
        </nav>
      )}

      {page === 5 && (
        <button
          onClick={() => setPage(0)}
          style={{
            position: 'fixed',
            bottom: '18px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'transparent',
            border: 'none',
            color: 'rgba(255,255,255,0.65)',
            cursor: 'pointer',
            fontSize: '13px',
          }}
        >
          ↺ Relive the surprise
        </button>
      )}
    </main>
  );
}

export default App;
