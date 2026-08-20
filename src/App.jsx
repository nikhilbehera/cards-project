
import Card from './components/Card'



const App = () => {

  const jobs = [
  {
    brand: "Amazon",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrAsm2pfXr8qdLgeDkctCl53LqdwasgVHj7G_FrwfiavbHHNLXkK_W7wZm&s=10",
    name: "Amazon",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$32/hour",
    location: "Mumbai, India"
  },
  {
    brand: "Microsoft",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDVooNbmrQduvFXQhUp5e9GUajxnf-ZuEhnIJ0kRLXW8ZZQwnsCTpAUmg&s=10",
    name: "Microsoft",
    datePosted: "1 week ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$38/hour",
    location: "Mumbai, India"
  },
  {
    brand: "Google",
    logo: "https://img.magnific.com/premium-vector/logo-google_798572-207.jpg?semt=ais_hybrid&w=740&q=80",
    name: "Google",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$42/hour",
    location: "Mumbai, India"
  },
  {
    brand: "Meta",
    logo: "https://static.vecteezy.com/system/resources/thumbnails/004/201/564/small/meta-social-network-emblem-blue-stylish-letter-m-or-mobius-band-vector.jpg",
    name: "Meta",
    datePosted: "3 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$48/hour",
    location: "Mumbai, India"
  },
  {
    brand: "Apple",
    logo: "https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png",
    name: "Apple",
    datePosted: "4 weeks ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$45/hour",
    location: "Mumbai, India"
  },
  {
    brand: "Netflix",
    logo: "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/15844974/netflixlogo.0.0.1466448626.png?quality=90&strip=all&crop=1.2535702951444%2C0%2C97.492859409711%2C100&w=2400",
    name: "Netflix",
    datePosted: "6 days ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$50/hour",
    location: "Mumbai, India"
  },
  {
    brand: "NVIDIA",
    logo: "https://1000logos.net/wp-content/uploads/2017/05/Color-NVIDIA-Logo.jpg",
    name: "NVIDIA",
    datePosted: "3 weeks ago",
    post: "Software Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$44/hour",
    location: "Mumbai, India"
  },
  {
    brand: "Adobe",
    logo: "https://blog.adobe.com/en/publish/2020/05/28/media_1d87bf78b1ce19defbef0c7858b4df696215a4048.png?width=750&format=png&optimize=medium",
    name: "Adobe",
    datePosted: "10 days ago",
    post: "Frontend Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$30/hour",
    location: "Mumbai, India"
  },
  {
    brand: "Salesforce",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa1FftzUMViN3361H7icjL61MqTDBwO6-OphPN0NZgb9p1p2c-NMNuexM&s=10",
    name: "Salesforce",
    datePosted: "5 weeks ago",
    post: "React Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$40/hour",
    location: "Mumbai, India"
  },
  {
    brand: "Uber",
    logo: "https://grapheine.com/wp-content/uploads/2018/10/uber-logo-2560x1576.webp",
    name: "Uber",
    datePosted: "10 weeks ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$46/hour",
    location: "Mumbai, India"
  }
];

  return (
    <div className="parent">
      {jobs.map((elem,idx)=> {
        
        return <div key={idx} >
          <Card  company={elem.name} post={elem.post} logo={elem.logo} brand={elem.brand} datePosted={elem.datePosted} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}  />
        </div>
      })}
    </div>
  );
};

export default App;
