
document.addEventListener("DOMContentLoaded", () => {
    const downloadBtn = document.getElementById("downloadSlipBtn");
    const slip = document.querySelector(".slip");

    if (!downloadBtn || !slip) return;

    downloadBtn.addEventListener("click", async () => {
        try {
            downloadBtn.disabled = true;
            downloadBtn.textContent = "Generating Image...";

            // Button ko screenshot se temporarily hide karo
            downloadBtn.style.visibility = "hidden";

            const canvas = await html2canvas(slip, {
                scale: 2,
                backgroundColor: "#ffffff",
                useCORS: true,
                logging: false
            });

            canvas.toBlob((blob) => {
                // Button wapas show karo
                downloadBtn.style.visibility = "visible";
                downloadBtn.disabled = false;
                downloadBtn.textContent = "Download Slip as Image";

                if (!blob) {
                    alert("Image generate nahi ho saki.");
                    return;
                }

                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");

                const orderNumber = document.querySelector(".header h2")
                    ?.textContent.trim() || "Order";

                link.href = url;
                link.download = `${orderNumber}-Order-Slip.png`;

                document.body.appendChild(link);
                link.click();
                link.remove();

                setTimeout(() => {
                    URL.revokeObjectURL(url);
                }, 1000);

            }, "image/png");

        } catch (error) {
            console.error("Image download error:", error);

            // Error ki surat mein bhi button restore karo
            downloadBtn.style.visibility = "visible";
            downloadBtn.disabled = false;
            downloadBtn.textContent = "Download Slip as Image";

            alert("Unable to download order slip image.");
        }
    });
});
