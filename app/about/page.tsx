import { FiInstagram, FiPhone, FiMail, FiHeart } from 'react-icons/fi'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Ruchira
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 text-lg mb-6">
              Welcome to Ruchira! We are passionate about bringing you the finest
              collection of premium products, carefully curated to meet your needs
              and exceed your expectations.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 mb-6">
              Our mission is to provide you with high-quality products that combine
              style, functionality, and value. We believe in building lasting
              relationships with our customers through exceptional service and
              authentic experiences.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              What We Offer
            </h2>
            <p className="text-gray-700 mb-6">
              From our carefully selected product range to our personalized
              customer service, every aspect of Ruchira is designed with you in
              mind. We continuously update our collection to bring you the latest
              trends and timeless classics.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
              Connect With Us
            </h2>
            <p className="text-gray-700 mb-6">
              We love hearing from our customers! Follow us on Instagram for the
              latest updates, behind-the-scenes content, and exclusive offers.
              You can also reach out to us directly via WhatsApp or email.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <a
                href="https://www.instagram.com/ruchira_j74"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-lg hover:opacity-90 transition"
              >
                <FiInstagram className="w-8 h-8 mb-3" />
                <span className="font-semibold">@ruchira_j74</span>
                <span className="text-sm mt-1">Follow us</span>
              </a>

              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^0-9]/g, '') || '1234567890'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                <FiPhone className="w-8 h-8 mb-3" />
                <span className="font-semibold">WhatsApp</span>
                <span className="text-sm mt-1">Chat with us</span>
              </a>

              <a
                href="mailto:info@ruchira.com"
                className="flex flex-col items-center p-6 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
              >
                <FiMail className="w-8 h-8 mb-3" />
                <span className="font-semibold">Email</span>
                <span className="text-sm mt-1">info@ruchira.com</span>
              </a>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200 text-center">
              <p className="text-gray-600 flex items-center justify-center">
                <FiHeart className="w-5 h-5 text-red-500 mr-2" />
                Made with love for our customers
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

