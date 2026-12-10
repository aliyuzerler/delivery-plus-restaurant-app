/** Turkish for the shared kit's own text (#151): buttons, states, errors, dates and validation. */
export const kitTurkish: Readonly<Record<string, string>> = {
  // Components
  Cancel: 'Vazgeç',
  Close: 'Kapat',
  Dismiss: 'Kapat',
  'Go back': 'Geri dön',
  Loading: 'Yükleniyor',
  'Tap to dismiss': 'Kapatmak için dokunun',
  'Try again': 'Tekrar dene',
  'Something went wrong': 'Bir sorun oluştu',
  'Something went wrong. Please try again.': 'Bir sorun oluştu. Lütfen tekrar deneyin.',
  'You appear to be offline': 'Çevrimdışı görünüyorsunuz',
  'Delivery Plus': 'Delivery Plus',
  '{count} in cart': 'sepette {count} ürün',
  'Show password': 'Şifreyi göster',
  'Hide password': 'Şifreyi gizle',

  // API client
  'Delivery Plus is having trouble right now. Please try again shortly.': 'Delivery Plus şu anda sorun yaşıyor. Lütfen birazdan tekrar deneyin.',
  'The request took too long. Check your connection and try again.': 'İstek çok uzun sürdü. Bağlantınızı kontrol edip tekrar deneyin.',
  "Can't reach Delivery Plus. Check your connection and try again.": 'Delivery Plus\'a ulaşılamıyor. Bağlantınızı kontrol edip tekrar deneyin.',
  'Please sign in again.': 'Lütfen yeniden giriş yapın.',

  // Session ended (#34, #202)
  'Your account is suspended': 'Hesabınız askıya alındı',
  "You can't use Delivery Plus with this account right now. If you think this is a mistake, contact Delivery Plus support.":
    'Bu hesapla Delivery Plus\'ı şu anda kullanamazsınız. Bunun bir hata olduğunu düşünüyorsanız Delivery Plus destek ekibine ulaşın.',
  OK: 'Tamam',
  'You have been signed out': 'Çıkışınız yapıldı',
  'Your session ended. Sign in again to continue.': 'Oturumunuz sona erdi. Devam etmek için yeniden giriş yapın.',
  'Sign in': 'Giriş yap',
  'This account is suspended.': 'Bu hesap askıya alınmış.',

  // Dates and greetings
  'Just now': 'şimdi',
  '{n}m ago': '{n} dk önce',
  '{n}h ago': '{n} sa önce',
  '{n}d ago': '{n} gün önce',
  'Good morning': 'Günaydın',
  'Good afternoon': 'İyi günler',
  'Good evening': 'İyi akşamlar',

  // Phone (#152, Turkey launch: +90)
  'Enter a Turkish mobile number, e.g. 05321234567 or +90 532 123 45 67 (Turkcell 53x, Vodafone 54x, Türk Telekom 50x/55x).':
    'Türkiye cep telefonu numarası girin, örn. 05321234567 ya da +90 532 123 45 67 (Turkcell 53x, Vodafone 54x, Türk Telekom 50x/55x).',
  'Turkish mobile, e.g. 0532 123 45 67': 'Cep telefonu, örn. 0532 123 45 67',

  // Sign-in errors
  'Unable to sign in right now.': 'Şu anda giriş yapılamıyor.',
  'Email or password is incorrect. Check for typos, or create an account if you are new.':
    'E-posta ya da şifre hatalı. Yazım hatası olmadığını kontrol edin ya da yeniyseniz hesap oluşturun.',
  'Too many sign-in attempts. Wait a minute, then try again.': 'Çok fazla giriş denemesi. Bir dakika bekleyip tekrar deneyin.',

  // Email verification code (backend #203, #252)
  'Verify your email': 'E-postanızı doğrulayın',
  'Enter the 6-digit code we sent to {email}.': '{email} adresine gönderdiğimiz 6 haneli kodu girin.',
  'The code works for 10 minutes.': 'Kod 10 dakika geçerlidir.',
  Code: 'Kod',
  Verify: 'Doğrula',
  'Resend code': 'Kodu yeniden gönder',
  'Resend code in {seconds} s': '{seconds} sn içinde yeniden gönderilebilir',
  'Back to sign in': 'Girişe dön',
  'Sign in again to get to your code.': 'Kodunuza ulaşmak için yeniden giriş yapın.',
  'Enter the 6 digits from the email.': 'E-postadaki 6 haneli kodu girin.',
  'We sent a new code to {email}.': '{email} adresine yeni bir kod gönderdik.',
  "That code isn't right. Check the email and try again.": 'Kod doğru değil. E-postayı kontrol edip tekrar deneyin.',
  'This code has expired. Request a new one.': 'Bu kodun süresi doldu. Yeni bir kod isteyin.',
  'Too many wrong codes. Request a new one.': 'Çok fazla hatalı kod. Yeni bir kod isteyin.',
  "That code is wrong or has expired. Request a new one if it's been more than 10 minutes.":
    'Kod hatalı ya da süresi dolmuş. 10 dakikadan uzun geçtiyse yeni bir kod isteyin.',
  'Too many tries. Wait a minute, then try again.': 'Çok fazla deneme. Bir dakika bekleyip tekrar deneyin.',
  'Unable to verify right now. Try again.': 'Şu anda doğrulanamıyor. Tekrar deneyin.',
  'Wait a minute before asking for another code.': 'Yeni kod istemeden önce bir dakika bekleyin.',
  "Email isn't available right now. Try again later.": 'E-posta şu anda kullanılamıyor. Daha sonra tekrar deneyin.',
  'Unable to send a new code right now. Try again.': 'Şu anda yeni kod gönderilemiyor. Tekrar deneyin.',
  'Email verified. Sign in to continue.': 'E-postanız doğrulandı. Devam etmek için giriş yapın.',

  // Password change and reset (backend #35)
  'Change password': 'Şifre değiştir',
  'You stay signed in here. Every other device is signed out.': 'Burada giriş yapmış kalırsınız. Diğer tüm cihazlardan çıkış yapılır.',
  'Current password': 'Mevcut şifre',
  'Enter your current password': 'Mevcut şifrenizi girin',
  'New password': 'Yeni şifre',
  'Confirm new password': 'Yeni şifreyi onaylayın',
  'At least 8 characters': 'En az 8 karakter',
  'Enter a new password': 'Yeni bir şifre girin',
  'Use at least {count} characters': 'En az {count} karakter kullanın',
  'Enter the new password again': 'Yeni şifreyi tekrar girin',
  "The passwords don't match": 'Şifreler eşleşmiyor',
  'Choose a password different from your current one.': 'Mevcut şifrenizden farklı bir şifre seçin.',
  'Your current password is wrong. Too many wrong tries lock the account for a while.':
    'Mevcut şifreniz hatalı. Çok fazla hatalı deneme hesabı bir süre kilitler.',
  'Unable to change your password right now. Try again.': 'Şifreniz şu anda değiştirilemiyor. Tekrar deneyin.',
  'Password changed. Your other devices were signed out.': 'Şifreniz değiştirildi. Diğer cihazlarınızdan çıkış yapıldı.',
  'Forgot password?': 'Şifrenizi mi unuttunuz?',
  'Forgot your password?': 'Şifrenizi mi unuttunuz?',
  "Enter your account's phone number. We'll text you a code to set a new password.":
    'Hesabınıza kayıtlı telefon numarasını girin. Yeni bir şifre belirlemeniz için size kısa mesajla kod göndereceğiz.',
  Phone: 'Telefon',
  'Only a phone number you verified in the app can get the code.': 'Kodu yalnızca uygulamada doğruladığınız bir telefon numarası alabilir.',
  'Send code': 'Kod gönder',
  'Unable to send a code right now. Try again.': 'Şu anda kod gönderilemiyor. Tekrar deneyin.',
  "Resetting a password by text message isn't available yet. Try again later.":
    'Kısa mesajla şifre sıfırlama henüz kullanılamıyor. Daha sonra tekrar deneyin.',
  'Too many requests. Wait a while, then try again.': 'Çok fazla istek. Bir süre bekleyip tekrar deneyin.',
  'Set a new password': 'Yeni şifre belirle',
  'Enter the code and choose a new password.': 'Kodu girin ve yeni bir şifre seçin.',
  'If {phone} is the verified phone of an account, we texted it a 6-digit code. It works for 5 minutes.':
    '{phone} bir hesabın doğrulanmış telefonuysa, 6 haneli bir kod gönderdik. Kod 5 dakika geçerlidir.',
  'Enter the 6 digits from the text message.': 'Kısa mesajdaki 6 haneli kodu girin.',
  "That code isn't right. Check the text message and the phone number, then try again.":
    'Kod doğru değil. Kısa mesajı ve telefon numarasını kontrol edip tekrar deneyin.',
  'Unable to reset your password right now. Try again.': 'Şifreniz şu anda sıfırlanamıyor. Tekrar deneyin.',
  'We sent a new code to {phone}.': '{phone} numarasına yeni bir kod gönderdik.',
  'Reset password': 'Şifreyi sıfırla',
  'Use a different number': 'Farklı bir numara kullan',
  'Password changed. Sign in with your new password.': 'Şifreniz değiştirildi. Yeni şifrenizle giriş yapın.',

  // Image uploads
  'Choose a JPEG, PNG or WebP image.': 'JPEG, PNG ya da WebP bir görsel seçin.',
  'Choose an image under {mb} MB.': '{mb} MB altında bir görsel seçin.',
  'The upload did not go through. Check your connection and try again.': 'Yükleme tamamlanamadı. Bağlantınızı kontrol edip tekrar deneyin.',

  // Language switch
  Language: 'Dil',
  'Restart the app to finish switching the layout direction.': 'Yerleşim yönünü tamamlamak için uygulamayı yeniden başlatın.',
};
