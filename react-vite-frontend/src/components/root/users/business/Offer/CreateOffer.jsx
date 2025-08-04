import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AuthenticationService from "../../../../../api/authentication/AuthenticationService";
import CreateOfferDataService from "../../../../../api/hobby/CreateOfferDataService";
import OfferInputField from "./fields/OfferInputField";
import OfferTextaria from "./fields/OfferTextaria";
import Footer from "../../../fragments/footer/Footer";
import LoadingDots from "./animation/LoadingDots";
import Background2 from "../../../fragments/background/Background2";
import styles from "../../../../../css/CreateOffer.module.css";
import style from "../../../../../css/Footer.module.css";

const CreateOffer = () => {
  const navigate = useNavigate();
  const username = AuthenticationService.getLoggedInUser();

  const [files, setFiles] = useState({});
  const [info, setInfo] = useState({
    name: "",
    slogan: "",
    category: "",
    intro: "",
    description: "",
    price: "",
    creator: username,
    location: "",
    profileImgUrl: "",
    galleryImgUrl1: "",
    galleryImgUrl2: "",
    galleryImgUrl3: "",
    contactInfo: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};

    if (!files.profileImgUrl) errs.profileImgUrl = "Profile photo is required";
    if (!info.name || info.name.length < 3) errs.name = "Hobby name must be at least 3 characters long";
    if (!info.slogan || info.slogan.length < 2 || info.slogan.length > 30) errs.slogan = "Slogan must be 2-30 characters";
    if (!info.category) errs.category = "Category is required";
    if (!info.intro || info.intro.length > 900) errs.intro = "Intro max 900 characters";
    if (!info.description || info.description.length > 2000) errs.description = "Description max 2000 characters";
    if (!info.price) errs.price = "Price is required";
    if (!info.location) errs.location = "Location is required";
    if (!files.galleryImgUrl1 || !files.galleryImgUrl2 || !files.galleryImgUrl3)
      errs.gallery = "3 gallery images are required";
    if (!info.contactInfo || info.contactInfo.length < 20 || info.contactInfo.length > 900)
      errs.contactInfo = "Contact info must be 20-900 characters";

    return errs;
  };

  const handleUpload = async () => {
    const imgUrls = [];
    const publicIds = [];

    const uploaders = [
      files.profileImgUrl,
      files.galleryImgUrl1,
      files.galleryImgUrl2,
      files.galleryImgUrl3,
    ].map(async (file) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("tags", "drixr9wtk,hobbie");
      formData.append("upload_preset", "vgf01lnc");
      formData.append("timestamp", Math.floor(Date.now() / 1000));

      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/drixr9wtk/image/upload",
        formData,
        { headers: { "X-Requested-With": "XMLHttpRequest" } }
      );

      imgUrls.push(res.data.secure_url);
      publicIds.push(res.data.public_id);
    });

    await Promise.all(uploaders);

    return {
      profileImgUrl: imgUrls[0],
      galleryImgUrl1: imgUrls[1],
      galleryImgUrl2: imgUrls[2],
      galleryImgUrl3: imgUrls[3],
      profileImg_id: publicIds[0],
      galleryImg1_id: publicIds[1],
      galleryImg2_id: publicIds[2],
      galleryImg3_id: publicIds[3],
    };
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length !== 0) return;

    try {
      setLoading(true);
      const uploadedData = await handleUpload();
      const finalData = { ...info, ...uploadedData };

      const res = await CreateOfferDataService(finalData);
      if (res.status === 201) {
      navigate("/business-home");
    }
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <main className={styles.offer_main}>
        <h1 className={styles.title_offer}>Create offer</h1>
        <form className={styles.form_offer} onSubmit={submitHandler}>
          <OfferInputField
            type="text"
            placeholder="ex: Painting, Swimming classes etc.."
            label="Hobbie Name"
            name="name"
            error={errors.name}
            onChange={(e) => setInfo({ ...info, name: e.target.value })}
          />
          <OfferInputField
            type="text"
            placeholder="your offer in one sentence..."
            label="Slogan"
            name="slogan"
            error={errors.slogan}
            onChange={(e) => setInfo({ ...info, slogan: e.target.value })}
          />
          {/* Category Select */}
          <div className={styles.form_field_2}>
            <span>Category</span>
            <select
              className={styles.custom_select}
              name="category"
              onChange={(e) => setInfo({ ...info, category: e.target.value })}
            >
              <option value="">Select category</option>
              {["ACTIVE", "SOCIAL", "FUN", "RELAX", "INTELLECTUAL", "CREATIVE", "OTHER"].map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.category && <small className={styles.errors_offer}>{errors.category}</small>}
          </div>
          {/* Textareas */}
          <OfferTextaria
            label="Intro"
            name="intro"
            error={errors.intro}
            onChange={(e) => setInfo({ ...info, intro: e.target.value })}
          />
          <OfferTextaria
            label="Description"
            name="description"
            error={errors.description}
            onChange={(e) => setInfo({ ...info, description: e.target.value })}
          />
          {/* Price and Location */}
          <OfferInputField
            type="number"
            label="Price per entry"
            name="price"
            error={errors.price}
            onChange={(e) => setInfo({ ...info, price: e.target.value })}
          />
          <div className={styles.form_field_2}>
            <span>Location</span>
            <select
              className={styles.custom_select}
              name="location"
              onChange={(e) => setInfo({ ...info, location: e.target.value })}
            >
              <option value="">Select location</option>
              {["BHUBANESWAR", "DELHI", "MUMBAI", "HYDERABAD", "BANGALORE", "LUCKNOW"].map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
            {errors.location && <small className={styles.errors_offer}>{errors.location}</small>}
          </div>
          {/* File Uploads */}
          <div className={styles.form_field_photos}>
            <label className={styles.label_name}>Gallery</label>
            {["profileImgUrl", "galleryImgUrl1", "galleryImgUrl2", "galleryImgUrl3"].map((key, idx) => (
              <article key={key} className={styles.button3}>
                <p className={styles.choose_file}>
                  {files[key] ? "Photo uploaded" : idx === 0 ? "Upload Profile" : "Choose a file"}
                </p>
                <input
                  type="file"
                  onChange={(e) => setFiles({ ...files, [key]: e.target.files[0] })}
                />
              </article>
            ))}
            {(errors.gallery || errors.profileImgUrl) && (
              <span className={styles.errors_offer}>Upload required images</span>
            )}
          </div>
          <OfferTextaria
            label="Contact info"
            name="contact"
            error={errors.contactInfo}
            onChange={(e) => setInfo({ ...info, contactInfo: e.target.value })}
          />
          {loading ? <LoadingDots /> : <button className={styles.submit_offer}>Submit</button>}
        </form>
      </main>
      <Footer class={style.footer_hobbie_details} />
      <Background2 />
    </>
  );
};

export default CreateOffer;
