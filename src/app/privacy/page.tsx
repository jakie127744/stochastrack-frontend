export default function PrivacyPage() {
    return (
      <div className="max-w-3xl mx-auto p-8 space-y-8 text-slate-600 dark:text-slate-300">
        <div className="border-b border-slate-200 dark:border-slate-700 pb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Privacy Policy</h1>
            <p className="text-sm text-slate-500">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">1. Introduction</h2>
            <p>
                At StochasTrack, accessible from stochastrack.com, one of our main priorities is the privacy of our visitors. 
                This Privacy Policy document contains types of information that is collected and recorded by StochasTrack and how we use it.
            </p>
        </section>

        <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">2. Log Files</h2>
            <p>
                StochasTrack follows a standard procedure of using log files. These files log visitors when they visit websites. 
                The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), 
                date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information 
                that is personally identifiable.
            </p>
        </section>
  
        <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">3. Cookies and Web Beacons</h2>
            <p>
                Like any other website, StochasTrack uses "cookies". These cookies are used to store information including visitors' 
                preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize 
                the users' experience by customizing our web page content based on visitors' browser type and/or other information.
            </p>
        </section>

        <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">4. Google DoubleClick DART Cookie</h2>
            <p>
                Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to 
                our site visitors based upon their visit to www.website.com and other sites on the internet. However, visitors may 
                choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the 
                following URL – <a href="https://policies.google.com/technologies/ads" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://policies.google.com/technologies/ads</a>
            </p>
        </section>

        <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">5. Children's Information</h2>
            <p>
                StochasTrack does not knowingly collect any Personal Identifiable Information from children under the age of 13. 
                If you think that your child provided this kind of information on our website, we strongly encourage you to 
                contact us immediately and we will do our best efforts to promptly remove such information from our records.
            </p>
        </section>

        <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">6. Consent</h2>
            <p>
                By using our website, you hereby consent to our Privacy Policy and agree to its Terms of Service.
            </p>
        </section>
      </div>
    );
  }
