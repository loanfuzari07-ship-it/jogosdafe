# **App Name**: Divina Diversão

## Core Features:

- Interactive Quiz Flow: Presents quiz questions with options, handles user selections with automatic progression and smooth transitions, and features a fixed animated progress bar.
- Quiz Processing & Results Display: Manages the 'Analyzing answers' screen with animated checks, then dynamically presents the personalized quiz results.
- Persistent Quiz State: Saves quiz progress and answers using localStorage, allowing users to resume from where they left off if they refresh the page, and offers a restart option.
- Dynamic Sales Page Presentation: Renders the complete sales page content in a block-structured format, including Hero, Features, Examples, Benefits, Testimonials, Bonus, Offer, Guarantee, and FAQ sections.
- Sales Page Interactive Elements: Implements Call-to-Action (CTA) buttons with smooth scrolling to the offer section, a mobile-only sticky CTA in the footer, and a 'Checkout here' modal on purchase button click.
- Responsive & Accessible Design: Ensures the application provides a mobile-first, responsive experience across devices, adhering to accessibility standards for good contrast, legible fonts, and ARIA attributes where applicable.
- Custom Event Logger: Implements an internal JavaScript logger that outputs specific user interaction events (like quiz starts, answers, page views, and clicks) to the browser's console for analytics.

## Style Guidelines:

- Primary color: A vibrant, sunny yellow (#F5C73D) to convey cheerfulness and energy, reflecting the playful and youthful theme. Chosen to be bold and inviting on a light background.
- Background color: A very light, subtly warm yellowish off-white (#F5F4F0), providing a clean and soft canvas that complements the primary color and other vibrant accents.
- Accent color: A rich, warm red-orange (#CF4517) for strong Call-to-Actions and key interactive elements, providing significant contrast and guiding user focus. It's analogous to the primary color but with higher saturation and less brightness for emphasis.
- Secondary color: A bright, fresh greenish-yellow (#BDE630) used for variety and to enhance the cheerful, natural theme, often paired with the primary or accent colors.
- Text color: A dark, almost black gray (#262626) to ensure optimal readability on light backgrounds and a modern aesthetic.
- Muted color: A neutral mid-gray (#808080) for subtle text, borders, or less prominent elements, maintaining harmony with the overall palette.
- Card background color: A subtly lighter, warm off-white (#F4F2EA) slightly differentiated from the main background, giving cards a gentle visual separation and premium feel.
- Success color: A clear and bright green (#33A81F) used for confirmations and positive feedback, providing standard recognition and a joyful tone.
- Headline font: 'Fredoka' (sans-serif) for its friendly, round, and childlike character, perfect for capturing an 'infantil' and 'alegre' tone. Note: currently only Google Fonts are supported.
- Body font: 'Nunito' (sans-serif) for its highly legible, balanced, and soft aesthetic, providing a professional yet approachable feel that pairs well with 'Fredoka'. Note: currently only Google Fonts are supported.
- Utilize inline SVG illustrations for hero elements and icons, featuring simple, colored shapes consistent with the app's cheerful and childlike aesthetic. These vector graphics ensure crisp display across all resolutions.
- Emphasize a premium, modern feel with generous border-radii on all elements, subtle drop shadows, and delicate gradients to add depth, especially for interactive cards and buttons. Implement a mobile-first, responsive design with a sticky progress bar visible only during the quiz. The sales page will feature alternating background color blocks and a mobile-specific sticky Call-to-Action button at the footer.
- Incorporate subtle and lightweight animations such as fade and slide transitions between screens, instant hover/tap feedback for buttons, an animated progress bar, and a cheerful confetti effect on the quiz result screen, primarily using CSS for performance.