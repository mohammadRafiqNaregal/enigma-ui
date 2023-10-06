// For CSS
declare module "*.module.css" {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const classes: any;
    export default classes;
}

// For SCSS
declare module "*.module.scss" {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const classes: any;
    export default classes;
}
