Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'序列号', width:281, sortable:true}, field:{name:'fyj_order_sn__fyj_sn_code',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_product_name',type:'string'}},
	{col:{header:'型号规格', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_product_size',type:'string'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_location_code',type:'string'}},
	{col:{header:'库位名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_batch_code',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_order_sn__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_edit_dept',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_house_name',type:'string'}},
	{col:{header:'是否盘盈', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_is_create',type:'string'}},
	{col:{header:'是否修改', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_is_modify',type:'string'}},
	{col:{header:'是否导入', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_sn__fyj_is_imp',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_sn_id',type:'string'}},
	{col:{header:'来源明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_src_det_id',type:'string'}},
	{col:{header:'条码库主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__barcode_list_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_location_id',type:'string'}},
	{col:{header:'来源单据id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_src_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_borrow_det__fyj_det_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_edit_deptid',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_sn__fyj_house_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_sel_borrow_sn'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}