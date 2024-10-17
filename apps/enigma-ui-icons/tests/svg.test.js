import fs from "fs";
import path from "path";
import klaw from "klaw";
import { DOMParser } from "@xmldom/xmldom";
/* eslint-disable */
const iconsDirectory = "./icons";

const validFileNamePattern = /^[a-z]+(-[a-z]+)*.svg$/;

const expected = {
    svgHeight: "24",
    svgWidth: "24",
    svgViewBox: "0 0 24 24",
    svgFill: "none",
};

// Function to check if a color value represents black
function isBlack(colorValue) {
    // Define all the representations of black you want to consider
    const blackValues = ["#424242"];
    return blackValues.includes(colorValue.toLowerCase().trim());
}

/**
 * Function to test an SVG file
 *  - contains only black colors
 *  - width height and viewPort values
 * @param {string} filePath path of the svg file
 */
function testSvgFile(filePath) {
    // Read the SVG file
    const data = fs.readFileSync(filePath, { encoding: "utf8" });

    // Parse the SVG content
    const doc = new DOMParser().parseFromString(data, "text/xml");
    const svgL = doc.getElementsByTagName("svg");
    if (svgL.length != 1) {
        throw new Error("Expected 1 <svg> tag, got", svgL.length);
    }
    const svg = svgL[0];
    const svgChildren = svg.getElementsByTagName("*");

    // check root svg attributes
    const svgWidth = svg.getAttribute("width");
    const svgHeight = svg.getAttribute("height");
    const svgViewBox = svg.getAttribute("viewBox");
    const svgFill = svg.getAttribute("fill");
    if (
        svgWidth !== expected.svgWidth ||
        svgHeight !== expected.svgHeight ||
        svgViewBox !== expected.svgViewBox ||
        svgFill !== expected.svgFill
    ) {
        throw new Error(
            `Invalid values for svg,
                attribute : expected <-> actual
                --------- : -------------------
                width     : ${expected.svgWidth} <-> ${svgWidth}
                height    : ${expected.svgHeight} <-> ${svgHeight}
                viewBox   : ${expected.svgViewBox} <-> ${svgViewBox}
                fill      : ${expected.svgFill} <-> ${svgFill}`
        );
    }

    // Traverse all elements and check their color attributes
    for (let i = 0; i < svgChildren.length; ++i) {
        const element = svgChildren[i];
        const fill = element.getAttribute("fill");
        const stroke = element.getAttribute("stroke");

        if ((fill && !isBlack(fill)) || (stroke && !isBlack(stroke))) {
            throw new Error(`File ${filePath} contains non-black color.`);
        }
    }
}

klaw(iconsDirectory)
    .on("data", (item) => {
        // return if not a file
        if (!item.stats.isFile()) return;
        // check basename pattern
        const fileName = path.basename(item.path);
        if (!validFileNamePattern.test(fileName)) {
            throw new Error(
                `Invalid svg name: ${fileName}.
                    Please use lowercase only separated with hyphen, ending in .svg extension`
            );
        }
        testSvgFile(item.path);
    })
    .on("error", (err, item) => {
        console.error("Error testing file", item.path, err.message);
        process.exit(1);
    })
    .on("end", () => {
        console.log("All file-tests passed.");
    });
