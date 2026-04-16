import React from 'react';
// import './contact.css'
import { FaPhone } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
export default function Contact() {
    const indoreVillages = [
    { name: "Agradi", area: "Depalpur", population: 421 },
    { name: "Ahirwas", area: "Depalpur", population: 590 },
    { name: "Akolya", area: "Depalpur", population: 524 },
    { name: "Ambalia", area: "Depalpur", population: 1121 },
    { name: "Amli", area: "Depalpur", population: 1009 },
    { name: "Aroda Kot", area: "Depalpur", population: 755 },
    { name: "Ataheda", area: "Depalpur", population: 3242 },
    { name: "Atyana", area: "Depalpur", population: 1224 },
    { name: "Aurangpura", area: "Depalpur", population: 1886 },
    { name: "Bachhoda", area: "Depalpur", population: 1443 },
    { name: "Badipura", area: "Depalpur", population: 1368 },
    { name: "Badoli Hoj", area: "Depalpur", population: 1436 },
    { name: "Bagoda", area: "Depalpur", population: 1246 },
    { name: "Bahirampur", area: "Depalpur", population: 1890 },
    { name: "Bajrangpura", area: "Depalpur", population: 628 },
    { name: "Banedia", area: "Depalpur", population: 5350 },
    { name: "Banya Khedi", area: "Depalpur", population: 918 },
    { name: "Barda Khedi", area: "Depalpur", population: 491 },
    { name: "Baroda Panth", area: "Depalpur", population: 926 },
    { name: "Begnda", area: "Depalpur", population: 1167 },
    { name: "Bhawargarh", area: "Depalpur", population: 1200 },
    { name: "Bhidota", area: "Depalpur", population: 800 },
    { name: "Bhil Balodi", area: "Depalpur", population: 900 },
    { name: "Bijepur", area: "Depalpur", population: 1500 },
    { name: "Billodagarhi", area: "Depalpur", population: 1100 },
    { name: "Birgoda", area: "Depalpur", population: 1000 },
    { name: "Boriya", area: "Depalpur", population: 950 },
    { name: "Borsi", area: "Depalpur", population: 1300 },
    { name: "Chand Khedi", area: "Depalpur", population: 850 },
    { name: "Chandan Khedi", area: "Depalpur", population: 1400 },
    { name: "Chander", area: "Depalpur", population: 1200 },
    { name: "Chatwada", area: "Depalpur", population: 1100 },
    { name: "Chiklonda", area: "Depalpur", population: 1150 },
    { name: "Chiman Khedi", area: "Depalpur", population: 900 },
    { name: "Chirakhan", area: "Depalpur", population: 1250 },
    { name: "Chitoda", area: "Depalpur", population: 980 },
    { name: "Datoda", area: "Depalpur", population: 1000 },
    { name: "Daultabad", area: "Depalpur", population: 1050 },
    { name: "Deora Khedi", area: "Depalpur", population: 890 },
    { name: "Dhannad", area: "Depalpur", population: 1400 },
    { name: "Dhanya", area: "Depalpur", population: 750 },
    { name: "Dharmat", area: "Depalpur", population: 1020 },
    { name: "Dharwara", area: "Depalpur", population: 1100 },
    { name: "Dhureri", area: "Depalpur", population: 860 },
    { name: "Ektasa", area: "Depalpur", population: 920 },
    { name: "Farkoda", area: "Depalpur", population: 1300 },
    { name: "Galonda", area: "Depalpur", population: 880 },
    { name: "Gangajal Khedi", area: "Depalpur", population: 990 },
    { name: "Ghadoda", area: "Depalpur", population: 1120 },
    { name: "Ghatabillod", area: "Depalpur", population: 1500 },
    { name: "Ghehun Khedi", area: "Depalpur", population: 970 },
    { name: "Giroda", area: "Depalpur", population: 800 },
    { name: "Girota", area: "Depalpur", population: 1100 },
    { name: "Gokalpur", area: "Depalpur", population: 1200 },
    { name: "Gudar", area: "Depalpur", population: 980 },
    { name: "Harnasa", area: "Depalpur", population: 1250 },
    { name: "Jalalpura", area: "Depalpur", population: 1300 },
    { name: "Jalodia Gyan", area: "Depalpur", population: 1350 },
    { name: "Jalodiya Panth", area: "Depalpur", population: 1400 },
    { name: "Jalodiya Par", area: "Depalpur", population: 1200 },
    { name: "Jamgoda", area: "Depalpur", population: 1000 },
    { name: "Jhalariya", area: "Depalpur", population: 890 },
    { name: "Kadoda", area: "Depalpur", population: 1050 },
    { name: "Kai", area: "Depalpur", population: 880 },
    { name: "Kakwa", area: "Depalpur", population: 1350 },
    { name: "Kalasura", area: "Depalpur", population: 1150 },
    { name: "Kalibillod", area: "Depalpur", population: 1250 },
    { name: "Kalmer", area: "Depalpur", population: 1400 },
    { name: "Kanwasa", area: "Depalpur", population: 950 },
    { name: "Karjoda", area: "Depalpur", population: 1100 },
    { name: "Karki", area: "Depalpur", population: 1300 },
    { name: "Karwasa", area: "Depalpur", population: 1250 },
    { name: "Katkoda", area: "Depalpur", population: 1450 },
    { name: "Keer Kheda", area: "Depalpur", population: 850 },
    { name: "Khadi", area: "Depalpur", population: 1000 },
    { name: "Khadolya", area: "Depalpur", population: 1120 },
    { name: "Khajraya", area: "Depalpur", population: 1340 },
    { name: "Khandia", area: "Depalpur", population: 1200 },
    { name: "Khanjar Kheda", area: "Depalpur", population: 1100 },
    { name: "Khanpur", area: "Depalpur", population: 980 },
    { name: "Kharsoda", area: "Depalpur", population: 1300 },
    { name: "Khatediya Sarang", area: "Depalpur", population: 900 },
    { name: "Khatwadi", area: "Depalpur", population: 850 },
    { name: "Khimalawda", area: "Depalpur", population: 1150 },
    { name: "Khireli", area: "Depalpur", population: 1250 },
    { name: "Kishanpura", area: "Depalpur", population: 1400 },
    { name: "Kulala", area: "Depalpur", population: 1000 },
    { name: "Kundhara", area: "Depalpur", population: 1200 },
    { name: "Lalendipura", area: "Depalpur", population: 1050 },
    { name: "Limbodapar", area: "Depalpur", population: 970 },
    { name: "Machal", area: "Depalpur", population: 1300 },
    { name: "Manpura", area: "Depalpur", population: 1100 },
    { name: "Medat", area: "Depalpur", population: 950 },
    { name: "Mendakwas", area: "Depalpur", population: 1250 },
    { name: "Methwada", area: "Depalpur", population: 800 },
    { name: "Mohna", area: "Depalpur", population: 1400 },
    { name: "Mothala", area: "Depalpur", population: 1050 },
    { name: "Mundipur", area: "Depalpur", population: 980 },
    { name: "Mundls Kalma", area: "Depalpur", population: 1150 },
    { name: "Muradpura", area: "Depalpur", population: 900 },
    { name: "Nandra", area: "Depalpur", population: 1100 },
    { name: "Nevari", area: "Depalpur", population: 1500 },
    { name: "Nogawan Khanjar", area: "Depalpur", population: 850 },
    { name: "Nogawan Surf", area: "Depalpur", population: 1250 },
    { name: "Nolana", area: "Depalpur", population: 1000 },
    { name: "Osra", area: "Depalpur", population: 900 },
    { name: "Osrod", area: "Depalpur", population: 1200 },
    { name: "Padlya", area: "Depalpur", population: 1050 },
    { name: "Palasiypar", area: "Depalpur", population: 1350 },
    { name: "Palsoda", area: "Depalpur", population: 1100 },
    { name: "Parinalwasa", area: "Depalpur", population: 1300 },
    { name: "Pelmalpur", area: "Depalpur", population: 1400 },
    { name: "Phulan", area: "Depalpur", population: 1200 },
    { name: "Pipliya Jhagdu", area: "Depalpur", population: 950 },
    { name: "Pirpipliya", area: "Depalpur", population: 1050 },
    { name: "Pitawali", area: "Depalpur", population: 1150 },
    { name: "Ralayta", area: "Depalpur", population: 1250 },
    { name: "Rambadodiya", area: "Depalpur", population: 1000 },
    { name: "Rampuria", area: "Depalpur", population: 800 },
    { name: "Rangwasa", area: "Depalpur", population: 1350 },
    { name: "Ranmalbiluod", area: "Depalpur", population: 900 },
    { name: "Rawad", area: "Depalpur", population: 1250 },
    { name: "Rayatpura", area: "Depalpur", population: 1400 },
    { name: "Ringanwas", area: "Depalpur", population: 1050 },
    { name: "Rolai", area: "Depalpur", population: 950 },
    { name: "Rudrakhya", area: "Depalpur", population: 1200 },
    { name: "Runawada", area: "Depalpur", population: 1000 },
    { name: "Sagdod", area: "Depalpur", population: 1100 },
    { name: "Salampur", area: "Depalpur", population: 1150 },
    { name: "Sanawda", area: "Depalpur", population: 1250 },
    { name: "Sangvi", area: "Depalpur", population: 1300 },
    { name: "Sater", area: "Depalpur", population: 1400 },
    { name: "Sejwani", area: "Depalpur", population: 800 },
    { name: "Semda", area: "Depalpur", population: 900 },
    { name: "Shahawda", area: "Depalpur", population: 1200 },
    { name: "Shahpura", area: "Depalpur", population: 1250 },
    { name: "Shivgarh", area: "Depalpur", population: 1100 },
    { name: "Sironjya", area: "Depalpur", population: 950 },
    { name: "Sunala", area: "Depalpur", population: 1350 },
    { name: "Tajkhedi", area: "Depalpur", population: 1400 },
    { name: "Takipura", area: "Depalpur", population: 1000 },
    { name: "Talawali", area: "Depalpur", population: 850 },
];
    return (
        <>
            <main className='p-5' id='contact'>
                <h2 className="container text-center"><span className="underline">Contact <span className="text-primary">Us</span></span></h2>                <div className='container w-100 justify-content-center d-flex align-content-center'>
                <p className='p-4 w-75 text-secondary text-center'>We value your feedback and are here to assist you with any inquiries you may have. Whether you have questions about our services, need support, or just want to get in touch, we're here to help.  </p>
                </div>
                    <center>
                    <hr className='w-25' />
                    </center>
                <div className="container py-5">
                    <div className="row g-5">
                        <div className="col-xl-6">
                            <div className="row row-cols-md-2 g-4">
                                <div className="aos-item" data-aos="fade-up" data-aos-delay="200">
                                    <div className="aos-item__inner">
                                        <div className="bg-light hvr-shutter-out-horizontal d-block p-3">
                                            <div className="d-flex justify-content-start">
                                                <HiOutlineMail className='fs-4' />
                                                <span className="h5 ms-2">Email</span>
                                            </div>
                                            <span>owner@gmail.com</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="aos-item" data-aos="fade-up" data-aos-delay="400">
                                    <div className="aos-item__inner">
                                        <div className="bg-light hvr-shutter-out-horizontal d-block p-3">
                                            <div className="d-flex justify-content-start">
                                                <FaPhone className='fs-4' />
                                                <span className="ms-2 h5">Phone</span>
                                            </div>
                                            <span>+0123456789, +9876543210</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="aos-item mt-4" data-aos="fade-up" data-aos-delay="600">
                                <div className="aos-item__inner">
                                    <div className="bg-light hvr-shutter-out-horizontal d-block p-3">
                                        <div className="d-flex justify-content-start">
                                            <i className="fa-solid fa-location-pin h3 pe-2"></i>
                                            <span className="h5">Owner location</span>
                                        </div>
                                        <span>111, Depalpur Indore, Madhaya Pradesh</span>
                                    </div>
                                </div>
                            </div>
                            <div className="aos-item" data-aos="fade-up" data-aos-delay="800">
                            <div className="mt-4 w-100 aos-item__inner">
                    
                                    <iframe className="hvr-shadow" width="100%" height="345" frameBorder="0" scrolling="no" marginHeight="0" marginWidth="0" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235526.95019066145!2d75.69868945380068!3d22.724204647553854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b410ddb%3A0x96ec4da356240f4!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1715926062532!5m2!1sen!2sin&amp;height=300&amp;hl=en&amp;q=1%20Grafton%20Street,%20Dublin,%20Ireland+()&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"></iframe>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6">
                            <h2 className="pb-4">Leave a message</h2>
                            <div className="row g-4">
                                <div className="col-6 mb-3">
                                    <label htmlFor="fname" className="form-label">First Name</label>
                                    <input type="text" className="form-control" id="fname" placeholder="John" />
                                </div>
                                <div className="col-6 mb-3">
                                    <label htmlFor="lname" className="form-label">Last Name</label>
                                    <input type="text" className="form-control" id="lname" placeholder="Doe" />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input type="email" className="form-control" id="email" placeholder="name@example.com" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="phone" className="form-label">Phone</label>
                                <input type="tel" className="form-control" id="phone" placeholder="+1234567890" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="country" className="form-label">State</label>
                                <select className="form-select" id="country" aria-label="Default select example">
                                    {indoreVillages.map((data, index) => <option key={index} value={index + 1}>
                                        {data.name}
                                    </option>)}

                                </select>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="message" className="form-label">Message</label>
                                <textarea className="form-control" id="message" rows="3"></textarea>
                            </div>
                            <button type="button" className="btn btn-dark">Send Message</button>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
