import { Formik, Form, Field, ErrorMessage } from "formik";
import { Button, Card } from "antd";
import { registerCustomer } from "../../api/auth";
import { useState } from "react";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import "../PageStyling/LoginPage.css";
import Logo from "../Images/Logo2.png";

export default function CustomerRegister() {

  const navigate = useNavigate();
  const [registerError, setRegisterError] = useState(false);

  const registerSchema = Yup.object().shape({
    username: Yup.string()
      .min(3, "Username too short")
      .max(12, "Username too long")
      .required("Username required"),

    email: Yup.string()
      .email("Invalid email")
      .required("Email required"),

    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password required"),
  });

  const handleSubmit = (values, { setSubmitting }) => {

    setSubmitting(true);

    const userData = {
      Username: values.username,
      Email: values.email,
      Password: values.password,
    };

    registerCustomer(userData)
      .then((response) => {

        setSubmitting(false);

        if (response.auth === "success") {
          navigate("/customerPortal");
        }

      })
      .catch((error) => {
        console.log(error);
        setRegisterError(true);
        setSubmitting(false);
      });
  };

  return (
    <div className="login-box">

      <div className="navbar">
        <img
          className="aruci--logo"
          src={Logo}
          onClick={() => navigate("/")}
        />
        <h1 className="topic">Customer Register</h1>
      </div>

      <Card hoverable title="CREATE ACCOUNT" className="login--card">

        <Formik
          initialValues={{
            username: "",
            email: "",
            password: "",
          }}
          validationSchema={registerSchema}
          onSubmit={handleSubmit}
        >

          {(props) => (
            <Form className="customer--reg--form">

              <span>
                <Field
                  type="text"
                  name="username"
                  placeholder="Username"
                />
                <ErrorMessage name="username" component="div" />
              </span>

              <span>
                <Field
                  type="email"
                  name="email"
                  placeholder="Email"
                />
                <ErrorMessage name="email" component="div" />
              </span>

              <span>
                <Field
                  type="password"
                  name="password"
                  placeholder="Password"
                />
                <ErrorMessage name="password" component="div" />
              </span>

              <Button
                className="customer--reg--form--submit"
                type="primary"
                danger={registerError}
                onClick={props.handleSubmit}
                loading={props.isSubmitting}
              >
                Register
              </Button>
            </Form>
          )}
        </Formik>
      </Card>
    </div>
  );
}