// Everyone in the group, rendered on index.html (PI and active members) and on
// people.html (the same plus alumni). See CONTRIBUTING.md for the fields.
const people = [
  {
    name: 'Dr. Andreas Bender',
    status: 'pi',
    role: 'Principal Investigator',
    affiliation: 'Department of Statistics, LMU Munich · Munich Center for Machine Learning',
    photo: 'assets/team/bender.jpg',
    url: 'https://adibender.github.io',
    bio: '',
  },

  // Active members
  {
    name: 'Dr. John Zobolas',
    status: 'active',
    role: 'Postdoc',
    affiliation: 'Oslo University Hospital',
    photo: 'https://github.com/bblodfon.png?size=160',
    url: 'https://ous-research.no/home/aittokallio/Group-members/22409',
  },
  {
    name: 'Dr. Lukas Burk',
    status: 'active',
    role: 'Postdoc',
    affiliation: 'Leibniz Institute for Prevention Research and Epidemiology – BIPS, Bremen',
    photo: 'https://github.com/jemus42.png?size=160',
    url: 'https://lukasburk.de',
  },
  {
    name: 'Johannes Piller',
    status: 'active',
    role: 'PhD Student',
    affiliation: 'Department of Statistics, LMU Munich · Munich Center for Machine Learning',
    photo: 'https://github.com/johannespiller.png?size=160',
    url: 'https://www.stat.lmu.de/stablab/de/team/kontaktseite/johannes-piller-5d59aefc.html',
  },
  {
    name: 'Dr. Léa Orsini',
    status: 'active',
    role: 'Associated Researcher',
    affiliation: 'Roche, Basel',
    initials: 'LO',
    url: 'https://github.com/leaorsini',
  },
  {
    name: 'Maria Blanco',
    status: 'active',
    role: 'Research Associate',
    affiliation: 'Institute of Medical Statistics and Computational Biology, University of Cologne',
    initials: 'MB',
    url: 'https://imsb.uni-koeln.de/team/maria-blanco',
  },
  {
    name: 'Thomas Lieber',
    status: 'active',
    role: 'PhD Student',
    affiliation: 'Department of Computational Cognitive Science, Tilburg University',
    initials: 'TL',
    url: 'https://www.tilburguniversity.edu/about/schools/tshd/departments/dcs/staff',
  },

  // Alumni
  {
    name: 'Philipp Kopper',
    status: 'alumni',
    role: 'Former PhD Student',
    affiliation: 'Department of Statistics, LMU Munich · Munich Center for Machine Learning',
    photo: 'https://github.com/pkopper.png?size=160',
    url: 'https://github.com/pkopper',
  },
  {
    name: 'Dr. Theresa Stüber',
    status: 'alumni',
    role: 'PhD Student until 2026',
    affiliation: 'Department of Statistics, LMU Munich · LMU University Hospital',
    photo: 'assets/team/stueber.jpg',
    url: 'https://www.slds.stat.uni-muenchen.de/people/stueber/',
  },
  {
    name: 'Dr. Sophie Hanna Langbein',
    status: 'alumni',
    role: 'Former PhD Student',
    affiliation: 'Leibniz Institute for Prevention Research and Epidemiology – BIPS, Bremen',
    initials: 'SL',
    url: 'https://github.com/sophhan',
  },
  {
    name: 'Dr. Simon Wiegrebe',
    status: 'alumni',
    role: 'PhD Student until 2026',
    affiliation: 'Department of Statistics, LMU Munich · Munich Center for Machine Learning · University of Regensburg',
    photo: 'https://github.com/SimonWiegrebe.png?size=160',
    url: 'https://github.com/SimonWiegrebe',
  },
];

function personTile(p) {
  const add = (parent, tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return parent.appendChild(el);
  };

  const tile = document.createElement('div');
  tile.className = p.status === 'pi' ? 'person pi' : 'person';

  if (p.photo) {
    const img = add(tile, 'img', 'avatar');
    img.src = p.photo;
    img.alt = ''; // the name is right next to it
  } else {
    add(tile, 'span', 'monogram', p.initials).setAttribute('aria-hidden', 'true');
  }

  const body = add(tile, 'div');
  const heading = add(body, 'h4');
  if (p.url) {
    const link = add(heading, 'a', '', p.name);
    link.href = p.url;
    link.target = '_blank';
  } else {
    heading.textContent = p.name;
  }
  add(body, 'div', 'role', p.role);
  add(body, 'div', 'affil', p.affiliation);
  if (p.bio) add(body, 'p', '', p.bio);
  return tile;
}

// <div class="person-grid" data-people="pi|active|alumni"> takes everyone with
// that status, in the order of the list above.
document.querySelectorAll('[data-people]').forEach((grid) => {
  people
    .filter((p) => p.status === grid.dataset.people)
    .forEach((p) => grid.appendChild(personTile(p)));
});
