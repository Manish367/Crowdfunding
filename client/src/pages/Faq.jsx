import PageBanner from '../components/PageBanner.jsx';

function Accordion({ id, items }) {
  return (
    <div className="accordion dz-accordion accordion-sm" id={id}>
      {items.map((item, i) => (
        <div className="accordion-item" key={i}>
          <h2 className="accordion-header">
            <a
              href="#!"
              className="accordion-button collapsed"
              data-bs-toggle="collapse"
              data-bs-target={`#${id}-collapse-${i}`}
              aria-expanded="false"
            >
              {item.q}
              <span className="toggle-close"></span>
            </a>
          </h2>
          <div id={`${id}-collapse-${i}`} className="accordion-collapse collapse" data-bs-parent={`#${id}`}>
            <div className="accordion-body">
              <p className="m-b0">{item.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const SEC1 = [
  {
    q: 'What is Akcel and how does it work?',
    a: 'Akcel is a crowdfunding platform where anyone can create a fundraiser for medical, educational, community or creative causes. Donors contribute securely online and funds are transferred directly to the beneficiary.'
  },
  {
    q: 'How much does it cost to start a fundraiser?',
    a: 'Starting a fundraiser on Akcel is completely free. Standard payment-gateway charges apply on each donation, which are deducted automatically.'
  },
  {
    q: 'Who can start a fundraiser?',
    a: 'Any individual or registered organisation with a valid ID, bank account and postal address can start a fundraiser after a short verification process.'
  }
];

const SEC2 = [
  {
    q: 'Is my donation secure?',
    a: 'Yes. All payments are processed over encrypted connections by PCI-DSS compliant payment partners. Akcel never stores your card details.'
  },
  {
    q: 'Will I get a receipt for my donation?',
    a: 'A donation receipt is emailed to you automatically after every successful contribution.'
  },
  {
    q: 'Can I donate anonymously?',
    a: 'Absolutely — simply choose the anonymous option at checkout and your name will not be displayed publicly.'
  }
];

const SEC3 = [
  {
    q: 'How do I withdraw the funds I raised?',
    a: 'Funds can be withdrawn to your verified bank account at any time from your dashboard. Withdrawals are typically processed within 3-5 business days.'
  },
  {
    q: 'What happens if a campaign does not reach its goal?',
    a: 'Akcel uses a keep-what-you-raise model. You keep every donation received, even if the goal is not met.'
  },
  {
    q: 'Can I edit my fundraiser after publishing?',
    a: 'Yes, you can update the story, images and goal amount at any time from your campaign dashboard.'
  }
];

export default function Faq() {
  return (
    <div className="page-content bg-white">
      <PageBanner title="Faq" image="/images/large-pic5.jpg" />

      <section className="content-inner">
        <div className="container">
          <div className="row align-items-center flex-column-reverse flex-lg-row">
            <div className="col-lg-6 align-self-center">
              <div className="section-head m-b30">
                <h2 className="title">What Is Akcel ?</h2>
                <p>Everything you need to know about starting and running a fundraiser.</p>
              </div>
              <Accordion id="accordionFaq1" items={SEC1} />
            </div>
            <div className="col-lg-6 order-lg-2 order-1 m-b30">
              <div className="dz-media split-box rounded">
                <img src="/images/project-pic3.jpg" alt="FAQ" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light content-inner">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 m-b30">
              <div className="dz-media split-box rounded">
                <img src="/images/project-pic2.jpg" alt="FAQ" />
              </div>
            </div>
            <div className="col-lg-6 align-self-center m-b10">
              <div className="section-head m-b30">
                <h2 className="title">My donation secure?</h2>
                <p>How we keep every rupee you give safe and accounted for.</p>
              </div>
              <Accordion id="accordionFaq2" items={SEC2} />
            </div>
          </div>
        </div>
      </section>

      <section className="content-inner-2">
        <div className="container">
          <div className="row align-items-center flex-column-reverse flex-lg-row">
            <div className="col-lg-6 align-self-center">
              <div className="section-head m-b30">
                <h2 className="title">Most Frequent Question</h2>
                <p>Answers to the questions fundraisers ask us the most.</p>
              </div>
              <Accordion id="accordionFaq3" items={SEC3} />
            </div>
            <div className="col-lg-6 order-lg-2 order-1 m-b30">
              <div className="dz-media split-box rounded">
                <img src="/images/project-pic6.jpg" alt="FAQ" />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
