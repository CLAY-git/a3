RuleData = {
'app_role_fun':[
	{srcNodeId:"app_fun",destNodeId:"app_role_fun",layout:"/public/layout/layout_tree.js",whereSql:"",whereType:"",whereValue:""}
],
'app_role_user':[
	{srcNodeId:"sys_user",destNodeId:"app_role_user",layout:"/public/layout/layout_tree.js",whereSql:"user_id not in (select user_id from app_role_user where role_id = {FKEYID})",whereType:"",whereValue:""}
],
'bos_package_fun':[
	{srcNodeId:"sel_fun",destNodeId:"bos_package_fun",layout:"/public/layout/layout_tree.js",whereSql:"reg_type in ('main', 'treemain', 'selfun', 'result') and module_id not like '1010%'",whereType:"",whereValue:""}
],
'bos_package_use':[
	{srcNodeId:"bos_tenant",destNodeId:"bos_package_use",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'bos_var':[
	{srcNodeId:"bos_var",destNodeId:"bos_var",layout:"",whereSql:"bos_tenant_id = 'jxstar'",whereType:"",whereValue:""}
],
'dm_fieldcfg':[
	{srcNodeId:"sel_fieldcfg",destNodeId:"dm_fieldcfg",layout:"",whereSql:"dm_fieldcfg.field_type = '0'",whereType:"",whereValue:""}
],
'event_domain_det':[
	{srcNodeId:"sys_event",destNodeId:"event_domain_det",layout:"",whereSql:"fun_id = 'sysevent' and event_index < 10000",whereType:"",whereValue:""}
],
'fun_attrdes':[
	{srcNodeId:"fun_attr",destNodeId:"fun_attrdes",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fun_event':[
	{srcNodeId:"sys_event",destNodeId:"fun_event",layout:"",whereSql:"fun_id = 'sysevent' and event_index < 10000",whereType:"",whereValue:""}
],
'fun_tree':[
	{srcNodeId:"fun_tree",destNodeId:"fun_tree",layout:"",whereSql:"tree_id not in (select tree_id from fun_tree where fun_id = {FKEYID})",whereType:"",whereValue:""}
],
'fyj_account_flow_det':[
	{srcNodeId:"v_sales",destNodeId:"fyj_account_flow_det",layout:"",whereSql:"v_sales.check_money>0 and v_sales.fyj_out_id not in (select fyj_src_id from fyj_account_flow_det where fyj_flow_id = {FKEYID}) and (fyj_to_pick = '0' or (fyj_to_pick  = '1' and fyj_out_state = '4'))",whereType:"",whereValue:""}
],
'fyj_account_flow_ext_det':[
	{srcNodeId:"v_sales_items",destNodeId:"fyj_account_flow_ext_det",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_account_init':[
	{srcNodeId:"fyj_funds_account",destNodeId:"fyj_account_init",layout:"",whereSql:"fyj_funds_account.fyj_auditing in ('1','3') and fyj_funds_account.fyj_account_id not in (select fyj_account_init.fyj_account_id from fyj_account_init)",whereType:"",whereValue:""}
],
'fyj_account_pay_det':[
	{srcNodeId:"v_pur",destNodeId:"fyj_account_pay_det",layout:"",whereSql:"v_pur.check_money >0 and v_pur.fyj_in_id not in (select fyj_src_id from fyj_account_pay_det where fyj_pay_id = {FKEYID}) and (fyj_to_pick = '0' or (fyj_to_pick  = '1' and fyj_out_state = '4'))",whereType:"",whereValue:""}
],
'fyj_account_pay_ext_det':[
	{srcNodeId:"v_pur_items",destNodeId:"fyj_account_pay_ext_det",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_barcode_list_back':[
	{srcNodeId:"fyj_order_sn_back",destNodeId:"fyj_barcode_list_back",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_barcode_list_entrust_back':[
	{srcNodeId:"fyj_order_sn_back",destNodeId:"fyj_barcode_list_entrust_back",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_barcode_list_entrust_mat_back':[
	{srcNodeId:"fyj_order_sn_back",destNodeId:"fyj_barcode_list_entrust_mat_back",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_customer_account_det':[
	{srcNodeId:"v_sales_items",destNodeId:"fyj_customer_account_det",layout:"",whereSql:"ifnull(v_sales_items.fyj_is_account,'0')='0' and v_sales_items.fyj_det_id not in (select fyj_src_det_id from fyj_customer_account_det where fyj_account_id = {FKEYID})",whereType:"",whereValue:""}
],
'fyj_entrust_back_det':[
	{srcNodeId:"v_fyj_entrust_order_det",destNodeId:"fyj_entrust_back_det",layout:"",whereSql:"v_fyj_entrust_order_det.fyj_yet_num > 0",whereType:"",whereValue:""},
	{srcNodeId:"v_house_use_store",destNodeId:"fyj_entrust_back_det",layout:"",whereSql:"ifnull(v_house_use_store.fyj_is_entrust,'0') ='1'",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_entrust_back_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_is_entrust,'0') = '1' and ifnull(fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_entrust_in_det':[
	{srcNodeId:"v_fyj_entrust_order_det",destNodeId:"fyj_entrust_in_det",layout:"",whereSql:"v_fyj_entrust_order_det.fyj_entrust_state = '1'",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_entrust_in_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_is_entrust,'0') = '1' and ifnull(fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_entrust_mat_back_det':[
	{srcNodeId:"v_fyj_entrust_order_out_det",destNodeId:"fyj_entrust_mat_back_det",layout:"",whereSql:"v_fyj_entrust_order_out_det.fyj_yet_num > 0",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_entrust_mat_back_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_entrust_mat_out_det':[
	{srcNodeId:"v_fyj_entrust_order_out_det",destNodeId:"fyj_entrust_mat_out_det",layout:"",whereSql:"v_fyj_entrust_order_out_det.fyj_not_num > 0",whereType:"",whereValue:""},
	{srcNodeId:"v_house_use_store",destNodeId:"fyj_entrust_mat_out_det",layout:"",whereSql:"",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_entrust_mat_out_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_entrust_order_det':[
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_entrust_order_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_is_entrust,'0') = '1' and ifnull(fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_entrust_order_out_det':[
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_entrust_order_out_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_expected_flow_off_det':[
	{srcNodeId:"v_sales",destNodeId:"fyj_expected_flow_off_det",layout:"",whereSql:"v_sales.check_money>0 and v_sales.fyj_out_id not in (select fyj_src_id from fyj_expected_flow_off_det where fyj_off_id = {FKEYID})",whereType:"",whereValue:""}
],
'fyj_expected_flow_off_ext_det':[
	{srcNodeId:"v_sales_items",destNodeId:"fyj_expected_flow_off_ext_det",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_expected_pay_off_det':[
	{srcNodeId:"v_pur",destNodeId:"fyj_expected_pay_off_det",layout:"",whereSql:"v_pur.check_money>0 and v_pur.fyj_in_id not in (select fyj_src_id from fyj_expected_pay_off_det where fyj_off_id = {FKEYID})",whereType:"",whereValue:""}
],
'fyj_expected_pay_off_ext_det':[
	{srcNodeId:"v_pur_items",destNodeId:"fyj_expected_pay_off_ext_det",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_bom_modify':[
	{srcNodeId:"fyj_sel_product_store",destNodeId:"fyj_order_bom_modify",layout:"/public/layout/layout_tree.js",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn':[
	{srcNodeId:"fyj_barcode_list",destNodeId:"fyj_order_sn",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_back':[
	{srcNodeId:"fyj_barcode_list_back",destNodeId:"fyj_order_sn_back",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_borrow':[
	{srcNodeId:"barcode_list_borrow",destNodeId:"fyj_order_sn_borrow",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_down':[
	{srcNodeId:"barcode_list_down",destNodeId:"fyj_order_sn_down",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_entrust_back':[
	{srcNodeId:"fyj_barcode_list_entrust_back",destNodeId:"fyj_order_sn_entrust_back",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_entrust_in':[
	{srcNodeId:"fyj_barcode_list",destNodeId:"fyj_order_sn_entrust_in",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_entrust_mat_out':[
	{srcNodeId:"barcode_list_entrust_mat_out",destNodeId:"fyj_order_sn_entrust_mat_out",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_f_split':[
	{srcNodeId:"barcode_list_f_split",destNodeId:"fyj_order_sn_f_split",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_other_in':[
	{srcNodeId:"fyj_barcode_list",destNodeId:"fyj_order_sn_other_in",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_other_out':[
	{srcNodeId:"barcode_list_other_out",destNodeId:"fyj_order_sn_other_out",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_pd':[
	{srcNodeId:"barcode_list_pd",destNodeId:"fyj_order_sn_pd",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_pick':[
	{srcNodeId:"barcode_list_pick",destNodeId:"fyj_order_sn_pick",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_pick_back':[
	{srcNodeId:"barcode_list_pick_back",destNodeId:"fyj_order_sn_pick_back",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_product_in':[
	{srcNodeId:"fyj_barcode_list",destNodeId:"fyj_order_sn_product_in",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_product_move':[
	{srcNodeId:"barcode_list_product_move",destNodeId:"fyj_order_sn_product_move",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_product_out':[
	{srcNodeId:"barcode_list_product_out",destNodeId:"fyj_order_sn_product_out",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_replenish':[
	{srcNodeId:"barcode_list_replenish",destNodeId:"fyj_order_sn_replenish",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_replenish_back':[
	{srcNodeId:"barcode_list_replenish_back",destNodeId:"fyj_order_sn_replenish_back",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_return':[
	{srcNodeId:"barcode_list_return",destNodeId:"fyj_order_sn_return",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_sales_back':[
	{srcNodeId:"barcode_list_sales_back",destNodeId:"fyj_order_sn_sales_back",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_order_sn_up':[
	{srcNodeId:"barcode_list_up",destNodeId:"fyj_order_sn_up",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_other_in_det':[
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_other_in_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_other_out_det':[
	{srcNodeId:"v_house_use_store",destNodeId:"fyj_other_out_det",layout:"",whereSql:"",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_other_out_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_other_sn_entrust_nat_back':[
	{srcNodeId:"fyj_barcode_list_entrust_mat_back",destNodeId:"fyj_other_sn_entrust_nat_back",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_process_entrust_back_det':[
	{srcNodeId:"fyj_process_entrust_in_det_qry",destNodeId:"fyj_process_entrust_back_det",layout:"",whereSql:"fyj_process_entrust_in_det.fyj_quality_num > 0",whereType:"",whereValue:""}
],
'fyj_process_entrust_in_det':[
	{srcNodeId:"fyj_fyj_process_entrust_order_det_qry",destNodeId:"fyj_process_entrust_in_det",layout:"",whereSql:"fyj_process_entrust_order_det.fyj_entrust_state = '1'",whereType:"",whereValue:""}
],
'fyj_process_entrust_order_det':[
	{srcNodeId:"fyj_process_entrust_list",destNodeId:"fyj_process_entrust_order_det",layout:"",whereSql:"fyj_process_entrust_list.fyj_list_id not in (select fyj_src_id from fyj_process_entrust_order_det where fyj_order_id = {FKEYID})",whereType:"",whereValue:""}
],
'fyj_process_route_det':[
	{srcNodeId:"fyj_base_process",destNodeId:"fyj_process_route_det",layout:"",whereSql:"fyj_base_process.fyj_process_code not in (select fyj_process_code from fyj_process_route_det where fyj_route_id = {FKEYID})",whereType:"",whereValue:""}
],
'fyj_process_route_product':[
	{srcNodeId:"fyj_sel_product_store",destNodeId:"fyj_process_route_product",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_is_set_process,'0') = '0' and ifnull(fyj_base_product_cfg.fyj_is_work,'0') = '1'",whereType:"",whereValue:""}
],
'fyj_product_bom_det':[
	{srcNodeId:"fyj_sel_product_store",destNodeId:"fyj_product_bom_det",layout:"/public/layout/layout_tree.js",whereSql:"",whereType:"",whereValue:""}
],
'fyj_product_borrow_det':[
	{srcNodeId:"v_house_use_store",destNodeId:"fyj_product_borrow_det",layout:"",whereSql:"",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_product_borrow_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_product_down_det':[
	{srcNodeId:"v_fyj_product_up_down_imp",destNodeId:"fyj_product_down_det",layout:"",whereSql:"ifnull(v_fyj_product_up_down_imp.fyj_location_id,'') <> ''",whereType:"",whereValue:""}
],
'fyj_product_in_det':[
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_product_in_det",layout:"/public/layout/layout_tree.js",whereSql:"fyj_base_product_cfg.fyj_is_work ='1' and ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_product_move_det':[
	{srcNodeId:"v_house_use_store",destNodeId:"fyj_product_move_det",layout:"",whereSql:"",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_product_move_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_product_out_det':[
	{srcNodeId:"fyj_sales_order_det_qry",destNodeId:"fyj_product_out_det",layout:"",whereSql:"v_fyj_sales_order_det.fyj_sales_state = '1'",whereType:"",whereValue:""},
	{srcNodeId:"v_house_use_store",destNodeId:"fyj_product_out_det",layout:"",whereSql:"",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_product_out_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_product_out_det_imp':[
	{srcNodeId:"fyj_sales_order_det_qry",destNodeId:"fyj_product_out_det_imp",layout:"",whereSql:"v_fyj_sales_order_det.fyj_sales_state in ('1') and v_fyj_sales_order_det.fyj_det_id not in (select fyj_order_det_id from fyj_product_out_det where fyj_out_id = {FKEYID}) and exists(select * from fyj_base_product bp where bp.fyj_product_id = v_fyj_sales_order_det.fyj_product_id)",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product",destNodeId:"fyj_product_out_det_imp",layout:"",whereSql:"fyj_base_product.fyj_auditing in ('1','3') and fyj_base_product.fyj_product_id not in(select fyj_product_id from fyj_product_out_det where fyj_out_id = {FKEYID})",whereType:"",whereValue:""}
],
'fyj_product_pd_det':[
	{srcNodeId:"fyj_product_store",destNodeId:"fyj_product_pd_det",layout:"/public/layout/layout_tree.js",whereSql:"fyj_store_id not in (select distinct fyj_store_id from fyj_product_pd_det where (IFNULL(fyj_store_id,'') <> '' OR fyj_store_id <> 'null') and fyj_pd_id = {FKEYID}) and fyj_store_num > 0",whereType:"",whereValue:""}
],
'fyj_product_pick_apply':[
	{srcNodeId:"v_pick_imp_src",destNodeId:"fyj_product_pick_apply",layout:"",whereSql:"fyj_out_id not in (select ifnull(fyj_src_id,'') from fyj_product_pick_apply)",whereType:"",whereValue:""}
],
'fyj_product_pick_apply_det':[
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_product_pick_apply_det",layout:"/public/layout/layout_tree.js",whereSql:"fyj_base_product_cfg.fyj_not_store ='0' and ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_product_return_det':[
	{srcNodeId:"fyj_product_borrow_qry",destNodeId:"fyj_product_return_det",layout:"",whereSql:"v_product_borrow_det.fyj_not_num > 0 and v_product_borrow_det.fyj_det_id not in (select fyj_src_det_id from fyj_product_return_det where fyj_return_id = {FKEYID})",whereType:"",whereValue:""}
],
'fyj_product_split_f_det':[
	{srcNodeId:"v_house_use_store",destNodeId:"fyj_product_split_f_det",layout:"",whereSql:"",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_product_split_f_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_product_split_s_det':[
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_product_split_s_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_product_up_det':[
	{srcNodeId:"v_fyj_product_up_down_imp",destNodeId:"fyj_product_up_det",layout:"",whereSql:"ifnull(v_fyj_product_up_down_imp.fyj_location_id,'') = ''",whereType:"",whereValue:""}
],
'fyj_pur_back_det':[
	{srcNodeId:"fyj_pur_order_det_qry",destNodeId:"fyj_pur_back_det",layout:"",whereSql:"fyj_yet_num > 0",whereType:"",whereValue:""},
	{srcNodeId:"v_house_use_store",destNodeId:"fyj_pur_back_det",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_pur_in_det':[
	{srcNodeId:"fyj_pur_order_det_qry",destNodeId:"fyj_pur_in_det",layout:"",whereSql:"v_fyj_pur_order_det.fyj_sales_state = '1'",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_pur_in_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1' and ifnull(fyj_base_product_cfg.fyj_is_pur,'0') ='1'",whereType:"",whereValue:""}
],
'fyj_pur_order_det':[
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_pur_order_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_quailty_back_sn_list':[
	{srcNodeId:"sel_fyj_order_sn",destNodeId:"fyj_quailty_back_sn_list",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_quailty_back_sn_list_pur':[
	{srcNodeId:"sel_fyj_order_sn",destNodeId:"fyj_quailty_back_sn_list_pur",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'fyj_quality_case_det':[
	{srcNodeId:"fyj_check_info",destNodeId:"fyj_quality_case_det",layout:"",whereSql:"fyj_check_info.fyj_info_id not in (select fyj_info_id from fyj_quality_case_det where fyj_info_id= {FKEYID})",whereType:"",whereValue:""}
],
'fyj_sales_back_det':[
	{srcNodeId:"fyj_sales_order_det_qry",destNodeId:"fyj_sales_back_det",layout:"",whereSql:"v_fyj_sales_order_det.fyj_yet_num > 0",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_sales_back_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_sales_back_det_imp':[
	{srcNodeId:"fyj_sales_order_det_qry",destNodeId:"fyj_sales_back_det_imp",layout:"",whereSql:"fyj_det_id not in (select fyj_out_det_id from fyj_sales_back_det where fyj_out_det_id is not null)",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product",destNodeId:"fyj_sales_back_det_imp",layout:"",whereSql:"fyj_base_product.fyj_auditing in ('1','3') and fyj_base_product.fyj_product_id not in(select fyj_product_id from fyj_sales_back_det where fyj_back_id = {FKEYID})",whereType:"",whereValue:""}
],
'fyj_sales_order_det':[
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_sales_order_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_sales_order_invoice_det':[
	{srcNodeId:"sel_fyj_sales_order_det",destNodeId:"fyj_sales_order_invoice_det",layout:"",whereSql:"fyj_sales_order_det.fyj_invoice_not_money > 0 and fyj_sales_order_det.fyj_det_id not in (select fyj_order_det_id from fyj_sales_order_invoice_det where fyj_invoice_id = {FKEYID})",whereType:"",whereValue:""}
],
'fyj_supplier_account_det':[
	{srcNodeId:"v_pur_items",destNodeId:"fyj_supplier_account_det",layout:"",whereSql:"ifnull(v_pur_items.fyj_is_account,'0')='0'  and v_pur_items.fyj_det_id not in (select fyj_src_det_id from fyj_supplier_account_det where fyj_account_id = {FKEYID})",whereType:"",whereValue:""}
],
'fyj_work_order':[
	{srcNodeId:"fyj_sales_order_det_qry",destNodeId:"fyj_work_order",layout:"",whereSql:"v_fyj_sales_order_det.fyj_not_num > 0 and v_fyj_sales_order_det.fyj_not_work_num > 0",whereType:"",whereValue:""}
],
'fyj_work_order_process':[
	{srcNodeId:"fyj_base_process",destNodeId:"fyj_work_order_process",layout:"",whereSql:"fyj_base_process.fyj_process_code not in (select fyj_work_order_process.fyj_process_code from fyj_work_order_process where fyj_work_id = {FKEYID})",whereType:"",whereValue:""}
],
'fyj_work_pick_apply_det':[
	{srcNodeId:"fyj_work_order_pick",destNodeId:"fyj_work_pick_apply_det",layout:"",whereSql:"fyj_work_order_pick.fyj_not_num <= 0",whereType:"",whereValue:""}
],
'fyj_work_pick_back_det':[
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_work_pick_back_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_work_pick_det':[
	{srcNodeId:"v_house_use_store",destNodeId:"fyj_work_pick_det",layout:"",whereSql:"",whereType:"",whereValue:""},
	{srcNodeId:"fyj_base_product_cfg",destNodeId:"fyj_work_pick_det",layout:"/public/layout/layout_tree.js",whereSql:"ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'",whereType:"",whereValue:""}
],
'fyj_work_replenish_back_det':[
	{srcNodeId:"fyj_work_pick_apply_det_qry",destNodeId:"fyj_work_replenish_back_det",layout:"",whereSql:"fyj_work_pick_apply_det.fyj_yet_num > 0",whereType:"",whereValue:""},
	{srcNodeId:"fyj_work_order_pick",destNodeId:"fyj_work_replenish_back_det",layout:"",whereSql:"fyj_work_order_pick.fyj_more_num > 0",whereType:"",whereValue:""}
],
'fyj_work_replenish_det':[
	{srcNodeId:"fyj_sel_work_pick_apply",destNodeId:"fyj_work_replenish_det",layout:"",whereSql:"fyj_work_pick_apply_det.fyj_not_num > 0",whereType:"",whereValue:""},
	{srcNodeId:"fyj_sel_work_pick",destNodeId:"fyj_work_replenish_det",layout:"",whereSql:"fyj_work_order_pick.fyj_not_num <= 0",whereType:"",whereValue:""}
],
'oa_docs_obj':[
	{srcNodeId:"sys_user",destNodeId:"oa_docs_obj",layout:"/public/layout/layout_tree.js",whereSql:"not exists (select * from oa_docs_obj where obj_type = '1'  and right_type='0' and obj_id = user_id and docs_id = {FKEYID})",whereType:"",whereValue:""},
	{srcNodeId:"sys_dept",destNodeId:"oa_docs_obj",layout:"/public/layout/layout_tree.js",whereSql:"not exists (select * from oa_docs_obj where obj_type = '0' and right_type='0' and obj_id = dept_id and docs_id = {FKEYID})",whereType:"",whereValue:""}
],
'oa_docs_obj1':[
	{srcNodeId:"sys_user",destNodeId:"oa_docs_obj1",layout:"/public/layout/layout_tree.js",whereSql:"not exists (select * from oa_docs_obj where obj_type = '1'  and right_type='1' and obj_id = user_id and docs_id = {FKEYID})",whereType:"",whereValue:""},
	{srcNodeId:"sys_dept",destNodeId:"oa_docs_obj1",layout:"/public/layout/layout_tree.js",whereSql:"not exists (select * from oa_docs_obj where obj_type = '0'  and right_type='1' and obj_id = dept_id and docs_id = {FKEYID})",whereType:"",whereValue:""}
],
'oa_news_obj':[
	{srcNodeId:"sys_dept",destNodeId:"oa_news_obj",layout:"/public/layout/layout_tree.js",whereSql:"not exists (select * from oa_news_obj where obj_type = '0' and obj_id = dept_id and news_id = {FKEYID})",whereType:"",whereValue:""},
	{srcNodeId:"sys_user",destNodeId:"oa_news_obj",layout:"/public/layout/layout_tree.js",whereSql:"not exists (select * from oa_news_obj where obj_type = '1' and obj_id = user_id and news_id = {FKEYID})",whereType:"",whereValue:""}
],
'plet_fun':[
	{srcNodeId:"sel_fun",destNodeId:"plet_fun",layout:"/public/layout/layout_tree.js",whereSql:"reg_type in ('main','treemain')",whereType:"",whereValue:""}
],
'plet_portlet':[
	{srcNodeId:"sel_plettype",destNodeId:"plet_portlet",layout:"",whereSql:"not exists (select * from plet_portlet where plet_portlet.type_id = v_plet_type.type_id and plet_portlet.templet_id = {FKEYID})",whereType:"",whereValue:""}
],
'product_store_init_det':[
	{srcNodeId:"fyj_base_product",destNodeId:"product_store_init_det",layout:"/public/layout/layout_tree.js",whereSql:"fyj_base_product.fyj_auditing in ('1','3')",whereType:"",whereValue:""}
],
'rpt_detailwf':[
	{srcNodeId:"rpt_wfnode",destNodeId:"rpt_detailwf",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'sel_funcol':[
	{srcNodeId:"sel_field",destNodeId:"sel_funcol",layout:"/jxstar/studio/pub/layout_selfield.js",whereSql:"",whereType:"",whereValue:""}
],
'sys_fun_col':[
	{srcNodeId:"sel_field",destNodeId:"sys_fun_col",layout:"/jxstar/studio/pub/layout_selfield.js",whereSql:"",whereType:"",whereValue:""}
],
'sys_post_user':[
	{srcNodeId:"sys_user",destNodeId:"sys_post_user",layout:"/public/layout/layout_tree.js",whereSql:"sys_user.is_novalid = '0' and not exists (select * from sys_post_user where sys_user.user_id = sys_post_user.user_id and post_id = {FKEYID})",whereType:"",whereValue:""}
],
'sys_qrydet':[
	{srcNodeId:"sel_fun_col",destNodeId:"sys_qrydet",layout:"",whereSql:"fun_col.col_index < 10000",whereType:"",whereValue:""}
],
'sys_role_data':[
	{srcNodeId:"sys_datatype",destNodeId:"sys_role_data",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'sys_role_field':[
	{srcNodeId:"sel_fun_col",destNodeId:"sys_role_field",layout:"",whereSql:"col_code not like '%id'",whereType:"",whereValue:""}
],
'sys_role_fun':[
	{srcNodeId:"sel_fun",destNodeId:"sys_role_fun",layout:"/public/layout/layout_tree.js",whereSql:"reg_type in ('main', 'treemain', 'selfun', 'result','sub') and fun_base.module_id not like '1010%'",whereType:"",whereValue:""}
],
'sys_role_user':[
	{srcNodeId:"sys_user",destNodeId:"sys_role_user",layout:"/public/layout/layout_tree.js",whereSql:"sys_user.is_novalid = '0'",whereType:"",whereValue:""}
],
'sys_user':[
	{srcNodeId:"fyj_base_employee",destNodeId:"sys_user",layout:"/public/layout/layout_tree.js",whereSql:"fyj_base_employee.fyj_auditing in ('1','3') AND fyj_base_employee.fyj_is_out = '1' and fyj_base_employee.fyj_employee_code not in (select user_code from sys_user)",whereType:"",whereValue:""}
],
'sys_user_data':[
	{srcNodeId:"sys_datatype",destNodeId:"sys_user_data",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'sys_user_funx':[
	{srcNodeId:"sel_fun",destNodeId:"sys_user_funx",layout:"/public/layout/layout_tree.js",whereSql:"reg_type in ('main', 'treemain', 'selfun')",whereType:"",whereValue:""}
],
'sys_user_role':[
	{srcNodeId:"sys_role",destNodeId:"sys_user_role",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'sys_warnuser':[
	{srcNodeId:"sys_user",destNodeId:"sys_warnuser",layout:"/public/layout/layout_tree.js",whereSql:"sys_user.is_novalid = '0' and not exists (select * from warn_user where sys_user.user_id = warn_user.user_id and warn_id = {FKEYID})",whereType:"",whereValue:""}
],
'wf_free_user':[
	{srcNodeId:"sys_user",destNodeId:"wf_free_user",layout:"/public/layout/layout_tree.js",whereSql:"sys_user.is_novalid = '0'",whereType:"",whereValue:""}
],
'wf_node_field':[
	{srcNodeId:"sel_funcol",destNodeId:"wf_node_field",layout:"",whereSql:"not exists (select * from wf_node_field where wf_node_field.col_code = fun_col.col_code and wfnode_id = {FKEYID})",whereType:"",whereValue:""}
],
'wf_order_detcol':[
	{srcNodeId:"sel_funcol",destNodeId:"wf_order_detcol",layout:"",whereSql:"not exists (select * from wf_order_detcol where wf_order_detcol.detail_id = {FKEYID} and  fun_col.col_code = wf_order_detcol.field_name)",whereType:"",whereValue:""}
],
'wf_order_field':[
	{srcNodeId:"sel_funcol",destNodeId:"wf_order_field",layout:"",whereSql:"not exists (select * from wf_order_field where wf_order_field.order_id = {FKEYID} and  fun_col.col_code = wf_order_field.field_name)",whereType:"",whereValue:""}
],
'wf_order_node':[
	{srcNodeId:"wf_node",destNodeId:"wf_order_node",layout:"",whereSql:"",whereType:"",whereValue:""}
],
'wf_temp_user':[
	{srcNodeId:"sys_user",destNodeId:"wf_temp_user",layout:"/public/layout/layout_tree.js",whereSql:"sys_user.user_id not in (select assign_userid from wf_temp_user where tmp_nodeid = {FKEYID})",whereType:"",whereValue:""}
],
'wf_user':[
	{srcNodeId:"sys_user",destNodeId:"wf_user",layout:"/public/layout/layout_tree.js",whereSql:"sys_user.is_novalid = '0' and not exists (select * from wf_user where sys_user.user_id = wf_user.user_id and nodeattr_id = {FKEYID})",whereType:"",whereValue:""},
	{srcNodeId:"sys_post",destNodeId:"wf_user",layout:"",whereSql:"sys_post.auditing = '0' and not exists (select * from wf_user where sys_post.post_id = wf_user.user_id and nodeattr_id = {FKEYID})",whereType:"",whereValue:""}
]
};