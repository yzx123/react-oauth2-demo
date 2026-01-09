import { ReactNode, useRef, useState } from "react";
import { Col, Row, Space, Tooltip, TooltipProps } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faTimes } from "@fortawesome/free-solid-svg-icons";
import { isString } from "lodash";
import { SearchBar } from "@/type";
import Search from "antd/es/input/Search";
import styles from "./styles.module.scss";

export type ActionsHeaderProps = {
  actionButtons?: ReactNode;
  showSearch?: boolean;
  searchBar?: SearchBar;
  searchBarTooltip?: TooltipProps;
};

const defaultPlaceholder = "Search...";

const ActionsHeader = (props: Readonly<ActionsHeaderProps>): JSX.Element => {
  const {
    actionButtons: customActionButtons,
    showSearch = true,
    searchBar,
    searchBarTooltip,
  } = props;
  const { onSearch, isClearable, value, ...searchBarProps } = searchBar || {};
  const { mouseEnterDelay = 0.3, mouseLeaveDelay = 0 } = searchBarTooltip || {};
  const [tooltipOpen, setTooltipOpen] = useState(false);

  const delayRef = useRef<NodeJS.Timeout>();

  const triggerTooltip = (newOpen: boolean, delay: number) => {
    clearTimeout(delayRef.current);
    delayRef.current = setTimeout(() => setTooltipOpen(newOpen), delay);
  };

  const handleCloseTooltip = () => {
    const delay = mouseLeaveDelay * 1000;

    triggerTooltip(false, delay);
  };

  const handleOpenTooltip = () => {
    const delay = mouseEnterDelay * 1000;

    triggerTooltip(true, delay);
  };

  return (
    <Row>
      <Col flex="auto">
        <Space size={2}>{customActionButtons}</Space>
      </Col>
      <Col>
        <Space>
          {showSearch && (
            <Tooltip
              open={tooltipOpen}
              title={searchBar?.placeholder || defaultPlaceholder}
              placement="bottomLeft"
              arrow={false}
              // eslint-disable-next-line react/jsx-props-no-spreading
              {...searchBarTooltip}
            >
              <div>
                <Search
                  onClick={handleCloseTooltip}
                  onFocus={handleCloseTooltip}
                  onMouseOver={handleOpenTooltip}
                  onMouseLeave={handleCloseTooltip}
                  onInput={handleCloseTooltip}
                  placeholder={defaultPlaceholder}
                  suffix={
                    isClearable ? (
                      <FontAwesomeIcon
                        onClick={() => onSearch?.("")}
                        icon={faTimes}
                      />
                    ) : (
                      <FontAwesomeIcon
                        onClick={() => {
                          if (isString(value)) onSearch?.(value);
                        }}
                        icon={faSearch}
                      />
                    )
                  }
                  onSearch={onSearch}
                  value={value}
                  // eslint-disable-next-line react/jsx-props-no-spreading
                  {...searchBarProps}
                  className={styles["search-button"]}
                />
              </div>
            </Tooltip>
          )}
        </Space>
      </Col>
    </Row>
  );
};

export default ActionsHeader;
