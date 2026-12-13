import {labels} from '../labels';
import * as React from 'react';
import { swipeIntroLength, swipeFadeInLength } from "../constants";

interface SwipeIconState {
    visible: boolean;
    removed: boolean;
}

export class SwipeIcon extends React.Component<{}, SwipeIconState> {

    constructor(props: {}) {
        super(props);

        this.state = {
            visible: true,
            removed: false,
        };
    }

    private hideTimer?: number;
    private removeTimer?: number;

    componentWillUnmount() {
        window.clearTimeout(this.hideTimer);
        window.clearTimeout(this.removeTimer);
    }

    componentDidMount() {
        this.hideTimer = window.setTimeout(() => {
            this.setState({
                visible: false,
            });
        }, swipeIntroLength);

        this.removeTimer = window.setTimeout(() => {
            this.setState({
                removed: true,
            });
        }, swipeIntroLength + swipeFadeInLength);
    }

    render() {

        const classNames = ['SwipeIcon'];

        if (!this.state.visible) {
            classNames.push('Invisible');
        }

        return !this.state.removed ? <div className="DialogOverlay">
            <img alt={labels.spin} className={classNames.join(' ')} src="/assets/swipe-icon.svg"/>
        </div> : null;
    }
}