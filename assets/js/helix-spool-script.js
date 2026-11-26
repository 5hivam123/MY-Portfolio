/* ============================================================
   HELIX DRIFT 3D SPOOL SCRIPT FOR ACHIEVEMENTS & AWARDS
   Continuous Fluid 3D Auto-Rotation with Interactive Controls
   ============================================================ */

(function() {
    "use strict";

    var STEP = 0.38; /* radians per plate */
    var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var stage = document.getElementById("stage");
    var capBadge = document.getElementById("capBadge");
    var capTitle = document.getElementById("capTitle");
    var capDesc = document.getElementById("capDesc");
    var capMeta = document.getElementById("capMeta");
    var scrub = document.getElementById("scrub");
    var scrubFill = document.getElementById("scrubFill");
    var ticksBox = document.getElementById("ticks");
    var thumb = document.getElementById("thumb");

    if (!stage) return;

    var plates = [];
    var ticks = [];
    var PLATES = [];
    var nodes = stage.querySelectorAll(".plate");
    var N = nodes.length;

    Array.prototype.forEach.call(nodes, function(el, i) {
        var no = (i < 9 ? "0" + (i + 1) : "" + (i + 1));
        var info = el.querySelector(".plate-info");
        var h = info ? info.querySelector("h2") : null;
        var pp = info ? info.querySelector("p") : null;

        var p = {
            no: no,
            t: el.dataset.title || (h ? h.textContent.trim() : "Plate " + no),
            d: el.dataset.desc || (pp ? pp.textContent.trim() : ""),
            badge: el.dataset.badge || "Certificate",
            issuer: el.dataset.issuer || "",
            date: el.dataset.date || "",
            code: el.dataset.code || "",
            icon: el.dataset.icon || "📜"
        };
        PLATES.push(p);

        var m = el.querySelector(".plate-media");
        el.setAttribute("aria-label", p.t);
        el.dataset.i = i;

        plates.push({
            el: el,
            media: m,
            data: p
        });

        var src = el.dataset.img;
        if (src && m) {
            var pre = new Image();
            pre.onload = function() {
                m.style.backgroundImage = "url('" + pre.src + "')";
            };
            pre.src = src;
        }

        if (ticksBox) {
            var tk = document.createElement("i");
            tk.className = "tick";
            tk.style.left = (i / (nodes.length - 1) * 100) + "%";
            ticksBox.appendChild(tk);
            ticks.push(tk);
        }
    });

    var pos = 0,
        target = 0,
        raf = 0;
    var settled = -1;
    var RX = 560,
        RY = 48,
        COIL = 0.9,
        FALL = 0.52;

    var isHovered = false;
    var dragging = false;
    var autoSpeed = 0.0038; // Continuous smooth orbital rotation speed

    function readVars() {
        RX = window.innerWidth < 900 ? 320 : 560;
        RY = window.innerWidth < 900 ? 32 : 48;
    }
    readVars();
    window.addEventListener("resize", readVars);

    function updateCaption(i) {
        var p = PLATES[i];
        if (!p) return;

        if (capBadge) capBadge.textContent = p.icon;
        if (capTitle) capTitle.textContent = p.t;
        if (capDesc) capDesc.textContent = p.d;
        
        if (capMeta) {
            capMeta.innerHTML = "";
            if (p.badge) {
                var c1 = document.createElement("span");
                c1.className = "cap-chip highlight";
                c1.textContent = p.badge;
                capMeta.appendChild(c1);
            }
            if (p.issuer) {
                var c2 = document.createElement("span");
                c2.className = "cap-chip";
                c2.textContent = "🏛️ " + p.issuer;
                capMeta.appendChild(c2);
            }
            if (p.date) {
                var c3 = document.createElement("span");
                c3.className = "cap-chip";
                c3.textContent = "📅 " + p.date;
                capMeta.appendChild(c3);
            }
            if (p.code) {
                var c4 = document.createElement("span");
                c4.className = "cap-chip";
                c4.textContent = "🆔 " + p.code;
                capMeta.appendChild(c4);
            }
        }

        for (var t = 0; t < ticks.length; t++) {
            ticks[t].classList.toggle("on", t === i);
        }
    }

    function render() {
        var i, p, d, a, th, x, y, rotY, rotZ, sc, op, near = 999, nearI = 0;

        for (i = 0; i < N; i++) {
            p = plates[i];
            d = ((i - pos + N / 2 + N * 400) % N) - N / 2;
            a = Math.abs(d);

            if (a > 4) {
                if (p.el.style.display !== "none") p.el.style.display = "none";
                continue;
            }
            if (p.el.style.display === "none") p.el.style.display = "";

            if (a < near) {
                near = a;
                nearI = i;
            }

            th = d * STEP;
            x = Math.sin(th) * RX;
            y = -Math.sin(d * COIL) * RY;
            rotY = -th * 57.2958 * 0.85;
            rotZ = d * 1.2;

            sc = Math.max(0.38, 1 / (1 + FALL * Math.pow(a, 1.15)));
            op = Math.max(0.2, 1 - 0.28 * a);

            p.el.style.transform = "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px," + (-a * 85).toFixed(2) + "px) rotateY(" + rotY.toFixed(2) + "deg) rotateZ(" + rotZ.toFixed(2) + "deg) scale(" + sc.toFixed(3) + ")";
            p.el.style.opacity = op.toFixed(3);
            p.el.style.zIndex = Math.round(100 - a * 10);
        }

        if (nearI !== settled) {
            settled = nearI;
            updateCaption(settled);
        }

        var prog = (pos % N + N) % N / (N - 1);
        if (scrubFill) scrubFill.style.width = (prog * 100).toFixed(2) + "%";
        if (thumb) thumb.style.left = (prog * 100).toFixed(2) + "%";
    }

    /* Continuous fluid animation loop */
    function animate() {
        if (!REDUCED && !dragging && !isHovered) {
            target += autoSpeed;
        }

        var diff = target - pos;
        if (Math.abs(diff) > 0.0001) {
            pos += diff * 0.08;
        } else {
            pos = target;
        }

        render();
        raf = requestAnimationFrame(animate);
    }

    /* Pointer drag controls */
    var startX = 0, startPos = 0, lastX = 0, vx = 0;

    stage.addEventListener("pointerdown", function(e) {
        dragging = true;
        startX = e.clientX;
        lastX = e.clientX;
        startPos = target;
        stage.classList.add("dragging");
        try { stage.setPointerCapture(e.pointerId); } catch(err) {}
    });

    window.addEventListener("pointermove", function(e) {
        if (!dragging) return;
        var dx = e.clientX - startX;
        vx = e.clientX - lastX;
        lastX = e.clientX;
        target = startPos - dx / (window.innerWidth < 900 ? 140 : 220);
    });

    function endDrag() {
        if (!dragging) return;
        dragging = false;
        stage.classList.remove("dragging");
        target = Math.round(target - vx / 35);
    }

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    /* Click plate to center, or open modal if already active */
    stage.addEventListener("click", function(e) {
        var el = e.target.closest(".plate");
        if (!el) return;
        var i = parseInt(el.dataset.i, 10);
        if (!isNaN(i)) {
            var currentIdx = Math.round(pos);
            var diff = ((i - (currentIdx % N) + N / 2 + N * 400) % N) - N / 2;
            if (Math.abs(diff) < 0.25) {
                // If clicking the active front plate, open modal
                openCertModal(i);
            } else {
                target = currentIdx + diff;
            }
        }
    });

    /* Hover pause & resume */
    stage.addEventListener("mouseenter", function() { isHovered = true; });
    stage.addEventListener("mouseleave", function() { isHovered = false; });
    stage.addEventListener("touchstart", function() { isHovered = true; }, { passive: true });
    stage.addEventListener("touchend", function() { setTimeout(function() { isHovered = false; }, 2000); }, { passive: true });

    /* Scrubber click */
    if (scrub) {
        scrub.addEventListener("click", function(e) {
            var r = scrub.getBoundingClientRect();
            var pct = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
            var currentCycles = Math.floor(pos / N) * N;
            target = currentCycles + Math.round(pct * (N - 1));
        });
        scrub.addEventListener("mouseenter", function() { isHovered = true; });
        scrub.addEventListener("mouseleave", function() { isHovered = false; });
    }

    /* ============================================================
       CERTIFICATE LIGHTBOX MODAL FUNCTIONALITY
       ============================================================ */
    var certModal = document.getElementById("certModal");
    var certModalImg = document.getElementById("certModalImg");
    var certModalTitle = document.getElementById("certModalTitle");
    var certModalDesc = document.getElementById("certModalDesc");
    var certModalBadge = document.getElementById("certModalBadge");
    var certModalIssuer = document.getElementById("certModalIssuer");
    var certModalDate = document.getElementById("certModalDate");
    var certModalCode = document.getElementById("certModalCode");
    var certModalClose = document.getElementById("certModalClose");
    var certModalPrev = document.getElementById("certModalPrev");
    var certModalNext = document.getElementById("certModalNext");
    var viewCurrentCertBtn = document.getElementById("viewCurrentCertBtn");

    var currentModalIndex = 0;

    function openCertModal(idx) {
        if (!certModal) return;
        idx = ((idx % N) + N) % N;
        currentModalIndex = idx;
        var p = PLATES[idx];
        if (!p) return;

        var el = plates[idx] ? plates[idx].el : null;
        var imgSrc = el ? el.dataset.img : (p.img || "");

        if (certModalImg) {
            certModalImg.src = imgSrc || "";
            certModalImg.alt = p.t || "Certificate";
        }
        if (certModalTitle) certModalTitle.textContent = (p.icon || "📜") + " " + p.t;
        if (certModalDesc) certModalDesc.textContent = p.d || "";
        if (certModalBadge) certModalBadge.textContent = p.badge || "Verified Credential";
        if (certModalIssuer) certModalIssuer.textContent = p.issuer ? "🏛️ " + p.issuer : "";
        if (certModalDate) certModalDate.textContent = p.date ? "📅 " + p.date : "";
        if (certModalCode) certModalCode.textContent = p.code ? "🆔 " + p.code : "";

        certModal.classList.add("active");
        certModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeCertModal() {
        if (!certModal) return;
        certModal.classList.remove("active");
        certModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    if (certModalClose) {
        certModalClose.addEventListener("click", closeCertModal);
    }

    if (certModal) {
        certModal.addEventListener("click", function(e) {
            if (e.target === certModal) closeCertModal();
        });
    }

    if (certModalPrev) {
        certModalPrev.addEventListener("click", function(e) {
            e.stopPropagation();
            openCertModal(currentModalIndex - 1);
        });
    }

    if (certModalNext) {
        certModalNext.addEventListener("click", function(e) {
            e.stopPropagation();
            openCertModal(currentModalIndex + 1);
        });
    }

    if (viewCurrentCertBtn) {
        viewCurrentCertBtn.addEventListener("click", function() {
            openCertModal(settled >= 0 ? settled : 0);
        });
    }

    window.addEventListener("keydown", function(e) {
        if (!certModal || !certModal.classList.contains("active")) return;
        if (e.key === "Escape") closeCertModal();
        if (e.key === "ArrowLeft") openCertModal(currentModalIndex - 1);
        if (e.key === "ArrowRight") openCertModal(currentModalIndex + 1);
    });

    // Expose global open helper for gallery cards
    window.openCertificateModal = openCertModal;

    /* Start immediate smooth auto-rotation */
    render();
    updateCaption(0);
    animate();
})();
