document.addEventListener(
    "DOMContentLoaded",
    function () {


        // ==================================================
        // MENÚ MÓVIL
        // ==================================================

        const menuToggle =
            document.getElementById(
                "menuToggle"
            );


        const mainNav =
            document.getElementById(
                "mainNav"
            );


        if (
            menuToggle &&
            mainNav
        ) {

            menuToggle.addEventListener(
                "click",
                function () {


                    mainNav.classList.toggle(
                        "active"
                    );


                    const isOpen =
                        mainNav.classList.contains(
                            "active"
                        );


                    menuToggle.setAttribute(
                        "aria-expanded",
                        isOpen
                    );


                    menuToggle.textContent =
                        isOpen
                            ? "✕"
                            : "☰";

                }
            );



            const navLinks =
                mainNav.querySelectorAll(
                    "a"
                );


            navLinks.forEach(
                function (link) {


                    link.addEventListener(
                        "click",
                        function () {


                            mainNav.classList.remove(
                                "active"
                            );


                            menuToggle.textContent =
                                "☰";


                            menuToggle.setAttribute(
                                "aria-expanded",
                                "false"
                            );

                        }
                    );

                }
            );

        }



        // ==================================================
        // AÑO AUTOMÁTICO
        // ==================================================

        const year =
            document.getElementById(
                "year"
            );


        if (year) {

            year.textContent =
                new Date().getFullYear();

        }



        // ==================================================
        // GALERÍA
        // ==================================================

        const images =
            document.querySelectorAll(
                ".gallery-item"
            );


        const lightbox =
            document.getElementById(
                "lightbox"
            );


        const lightboxImage =
            document.getElementById(
                "lightboxImage"
            );


        const closeLightbox =
            document.getElementById(
                "closeLightbox"
            );



        images.forEach(
            function (image) {


                image.addEventListener(
                    "click",
                    function () {


                        if (
                            lightbox &&
                            lightboxImage
                        ) {


                            lightboxImage.src =
                                image.src;


                            lightbox.classList.add(
                                "active"
                            );


                            document.body.style.overflow =
                                "hidden";

                        }

                    }
                );

            }
        );



        function closeGallery() {


            if (!lightbox) {

                return;

            }


            lightbox.classList.remove(
                "active"
            );


            document.body.style.overflow =
                "auto";

        }



        if (closeLightbox) {

            closeLightbox.addEventListener(
                "click",
                closeGallery
            );

        }



        if (lightbox) {

            lightbox.addEventListener(
                "click",
                function (event) {


                    if (
                        event.target ===
                        lightbox
                    ) {

                        closeGallery();

                    }

                }
            );

        }



        // ==================================================
        // CERRAR LIGHTBOX CON ESC
        // ==================================================

        document.addEventListener(
            "keydown",
            function (event) {


                if (
                    event.key === "Escape"
                ) {


                    closeGallery();


                    if (whatsappMenu) {

                        whatsappMenu.classList.remove(
                            "active"
                        );

                    }

                }

            }
        );



        // ==================================================
        // WHATSAPP FLOTANTE
        // ==================================================

        const whatsappButton =
            document.getElementById(
                "whatsappButton"
            );


        const whatsappMenu =
            document.getElementById(
                "whatsappMenu"
            );



        if (
            whatsappButton &&
            whatsappMenu
        ) {


            whatsappButton.addEventListener(
                "click",
                function (event) {


                    event.stopPropagation();


                    whatsappMenu.classList.toggle(
                        "active"
                    );

                }
            );



            whatsappMenu.addEventListener(
                "click",
                function (event) {

                    event.stopPropagation();

                }
            );



            document.addEventListener(
                "click",
                function () {


                    whatsappMenu.classList.remove(
                        "active"
                    );

                }
            );

        }



        // ==================================================
        // FORMULARIO DE COTIZACIÓN
        // ==================================================

        const quoteForm =
            document.getElementById(
                "quoteForm"
            );


        if (quoteForm) {


            quoteForm.addEventListener(
                "submit",
                function (event) {


                    event.preventDefault();



                    const name =
                        document
                            .getElementById(
                                "name"
                            )
                            .value
                            .trim();



                    const eventType =
                        document
                            .getElementById(
                                "eventType"
                            )
                            .value;



                    const people =
                        document
                            .getElementById(
                                "people"
                            )
                            .value;



                    const date =
                        document
                            .getElementById(
                                "date"
                            )
                            .value;



                    const service =
                        document
                            .getElementById(
                                "service"
                            )
                            .value;



                    const whatsappNumber =
                        document
                            .getElementById(
                                "whatsappOption"
                            )
                            .value;



                    const message =
                        document
                            .getElementById(
                                "message"
                            )
                            .value
                            .trim();



                    // ======================================
                    // VALIDAR
                    // ======================================

                    if (
                        name === "" ||
                        eventType === ""
                    ) {


                        alert(
                            "Por favor completa tu nombre y tipo de evento."
                        );


                        return;

                    }



                    // ======================================
                    // CREAR MENSAJE
                    // ======================================

                    let text =

                        "Hola Banquetes Chávez 👋" +

                        "\n\nQuiero solicitar una cotización para mi evento." +

                        "\n\n👤 Nombre: " +
                        name +

                        "\n🎉 Tipo de evento: " +
                        eventType +

                        "\n🍽️ Servicio: " +
                        service;



                    if (
                        people !== ""
                    ) {

                        text +=

                            "\n👥 Número de personas: " +
                            people;

                    }



                    if (
                        date !== ""
                    ) {

                        text +=

                            "\n📅 Fecha del evento: " +
                            formatDate(
                                date
                            );

                    }



                    if (
                        message !== ""
                    ) {

                        text +=

                            "\n\n📝 Información adicional:" +

                            "\n" +
                            message;

                    }



                    text +=

                        "\n\nGracias.";



                    // ======================================
                    // CREAR URL WHATSAPP
                    // ======================================

                    const whatsappURL =

                        "https://wa.me/" +

                        whatsappNumber +

                        "?text=" +

                        encodeURIComponent(
                            text
                        );



                    // ======================================
                    // ABRIR WHATSAPP
                    // ======================================

                    window.open(
                        whatsappURL,
                        "_blank"
                    );

                }
            );

        }



        // ==================================================
        // FORMATEAR FECHA
        // ==================================================

        function formatDate(
            dateValue
        ) {


            if (!dateValue) {

                return "";

            }


            const parts =
                dateValue.split(
                    "-"
                );


            if (
                parts.length !== 3
            ) {

                return dateValue;

            }


            return (

                parts[2] +

                "/" +

                parts[1] +

                "/" +

                parts[0]

            );

        }



        // ==================================================
        // FECHA MÍNIMA
        // ==================================================

        const dateInput =
            document.getElementById(
                "date"
            );


        if (dateInput) {


            const today =
                new Date();


            const currentYear =
                today.getFullYear();


            const month =
                String(
                    today.getMonth() + 1
                ).padStart(
                    2,
                    "0"
                );


            const day =
                String(
                    today.getDate()
                ).padStart(
                    2,
                    "0"
                );


            dateInput.min =

                currentYear +

                "-" +

                month +

                "-" +

                day;

        }



        // ==================================================
        // EVITAR QUE DOS VIDEOS SUENEN A LA VEZ
        // ==================================================

        const videos =
            document.querySelectorAll(
                "video"
            );


        videos.forEach(
            function (currentVideo) {


                currentVideo.addEventListener(
                    "play",
                    function () {


                        videos.forEach(
                            function (otherVideo) {


                                if (
                                    otherVideo !==
                                    currentVideo
                                ) {

                                    otherVideo.pause();

                                }

                            }
                        );

                    }
                );

            }
        );


    }
);