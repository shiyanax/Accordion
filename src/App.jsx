import { useState } from 'react';

const faqs = [
  {
    title: 'Where are these chairs assembled?',
    text: 'Lorem ipsum dolor sit amet consectetur...',
  },
  {
    title: 'How long do I have to return my chair?',
    text: 'Pariatur recusandae dignissimos fuga...',
  },
  {
    title: 'Do you ship to countries outside the EU?',
    text: 'Excepturi velit laborum, perspiciatis nemo...',
  },
];

export default function App() {
  return (
    <div>
      <Accordion data={faqs} />
    </div>
  );
}

function Accordion({ data }) {
  // Track which item is open (by index)
  const [openIndex, setOpenIndex] = useState(null);

  function handleToggle(index) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <div className='accordion'>
      {data.map((el, i) => (
        <AccordionItem
          key={el.title}
          title={el.title}
          num={i}
          isOpen={openIndex === i}
          onToggle={() => handleToggle(i)}
        >
          <p>{el.text}</p>
        </AccordionItem>
      ))}
    </div>
  );
}

function AccordionItem({ num, title, isOpen, onToggle, children }) {
  return (
    <div className={`item ${isOpen ? 'open' : ''}`} onClick={onToggle}>
      <p className='number'>{num < 9 ? `0${num + 1}` : num + 1}</p>
      <p className='title'>{title}</p>
      <p className='icon'>{isOpen ? '-' : '+'}</p>
      {isOpen && <div className='content-box'>{children}</div>}
    </div>
  );
}
