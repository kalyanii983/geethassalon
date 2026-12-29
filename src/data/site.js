export const PHONE = '+91 93806 60616'
export const TEL = 'tel:+919380660616'
export const wa = (text = 'Hello Geethas Salon, I would like to book an appointment.') =>
  `https://wa.me/919380660616?text=${encodeURIComponent(text)}`
export const img = (n) => `/images/${n}.jpg`
export const nav = [['/', 'Home'], ['/about', 'About'], ['/hair', 'Hair'], ['/skin', 'Skin'], ['/makeup', 'Makeup'], ['/gallery', 'Gallery'], ['/contact', 'Contact']]
// Sample service content: edit once the client confirms the menu.
export const services = {
  hair: { title: 'Hair', line: 'Cut, colour and care shaped around how you wear it.', items: [
    ['Haircuts and styling', 'A cut planned around your face, texture and daily routine, finished with a blow-dry or set.'],
    ['Hair colouring', 'Global colour, highlights and root touch-ups, chosen with you against your skin tone.'],
    ['Hair spa', 'Cleanse, massage, mask and steam for hair that feels soft and rested.'],
    ['Hair treatments', 'Care for dryness, frizz or damage, suggested after looking at your hair.']] },
  skin: { title: 'Skin', line: 'Unhurried care for skin that looks fresh and feels comfortable.', items: [
    ['Organic facials', 'Botanical, chemical-free cleanse, gentle exfoliation, calming massage and herbal mask tailored to your skin.'],
    ['Hydra facial (Hydra with Kansa)', 'Deep pore cleansing and intense hydration paired with traditional Kansa wand lymphatic massage for a sculpted, radiant glow.'],
    ['Skincare treatments', 'Focused sessions for dullness, dryness or excess oil.'],
    ['Skin rejuvenation', 'Exfoliating and hydrating care to revive a tired complexion.'],
    ['Beauty care services', 'Threading, waxing, manicure and pedicure.']] },
  makeup: { title: 'Makeup', line: 'From the muhurtham to the last dance.', items: [
    ['Bridal makeup', 'A look planned with your saree, jewellery and ceremony timing in mind.'],
    ['Engagement makeup', 'Luminous and camera-ready, with soft definition.'],
    ['Party makeup', 'Colour, shine and lashes for an evening out.'],
    ['Professional makeup', 'Polished looks for shoots, interviews and stage.']] },
}
