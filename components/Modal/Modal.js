"use client";
import React, { useState } from "react";
import { styled, css } from "styled-components";

const Modal = () => {
  const [isOpen, setOpen] = useState(true);
  const [personName, setPersonName] = useState("");
  const [level, setLevel] = useState("");

  console.log(personName);

  return (
    <>
      {/* <!-- Trigger/Open The Modal --> */}
      <button
        id="myBtn"
        onClick={() => {
          setOpen(true);
        }}
      >
        Open Modal
      </button>

      {/* <!-- The Modal --> */}
      <ModalWrap id="myModal" className="modal" isOpen={isOpen}>
        {/* <!-- Modal content --> */}
        <div className="modal-content">
          <span className="close" onClick={() => setOpen(false)}>
            &times;
          </span>
          <p>
            你是誰？
            <input onChange={(e) => setPersonName(e.target.value)}></input>
          </p>
          <p>
            你的身份是？{" "}
            <input onChange={(e) => setLevel(e.target.value)}></input>
          </p>
          <button
            onClick={() => {
              if (personName && level) setOpen(false);
            }}
          >
            確認
          </button>
        </div>
      </ModalWrap>
    </>
  );
};

export default Modal;

// interface ModalWrapProps {
//   isOpen?: boolean;
// }

// const ModalWrap =
//   styled.div <
//   ModalWrapProps >

const ModalWrap = styled.div`
  /* The Modal (background) */
  /* .modal { */
  ${(props) => {
    return props.isOpen
      ? ""
      : css`
          display: none;
        `;
  }} /* Hidden by default */
  position: fixed; /* Stay in place */
  z-index: 1; /* Sit on top */
  left: 0;
  top: 0;
  width: 100%; /* Full width */
  height: 100%; /* Full height */
  overflow: auto; /* Enable scroll if needed */
  background-color: rgb(0, 0, 0); /* Fallback color */
  background-color: rgba(0, 0, 0, 0.4); /* Black w/ opacity */
  /* } */

  /* Modal Content/Box */
  .modal-content {
    background-color: #fefefe;
    margin: 15% auto; /* 15% from the top and centered */
    padding: 20px;
    border: 1px solid #888;
    width: 80%; /* Could be more or less, depending on screen size */
  }

  /* The Close Button */
  .close {
    color: #aaa;
    float: right;
    font-size: 28px;
    font-weight: bold;
  }

  .close:hover,
  .close:focus {
    color: black;
    text-decoration: none;
    cursor: pointer;
  }
`;
