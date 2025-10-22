Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in__fyj_auditing',type:'string'}},
	{col:{header:'入库单号', width:129, sortable:true}, field:{name:'fyj_pur_in__fyj_in_code',type:'string'}},
	{col:{header:'送货单号', width:100, sortable:true}, field:{name:'fyj_pur_in__fyj_send_code',type:'string'}},
	{col:{header:'订单号', width:138, sortable:true}, field:{name:'fyj_pur_in_det__fyj_order_code',type:'string'}},
	{col:{header:'供应商名称', width:133, sortable:true}, field:{name:'fyj_pur_in__fyj_supplier_name',type:'string'}},
	{col:{header:'货品编码', width:131, sortable:true}, field:{name:'fyj_pur_in_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:174, sortable:true}, field:{name:'fyj_pur_in_det__fyj_product_name',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in__fyj_edit_user',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_pur_in_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:111, sortable:true}, field:{name:'fyj_pur_in_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:56, sortable:true}, field:{name:'fyj_pur_in_det__fyj_unit',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_in__fyj_edit_date',type:'date'}},
	{col:{header:'入库数量', width:65, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in_det__fyj_in_num',type:'float'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in__fyj_edit_dept',type:'string'}},
	{col:{header:'单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in_det__fyj_price',type:'float'}},
	{col:{header:'入库金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in_det__fyj_money',type:'float'}},
	{col:{header:'供应商编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in__fyj_supplier_code',type:'string'}},
	{col:{header:'入库库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_location_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in__fyj_sales_user',type:'string'}},
	{col:{header:'入库库位名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'fyj_pur_in_det__fyj_batch_code',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_use_batch',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in__fyj_house_name',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_use_sn',type:'string'}},
	{col:{header:'总金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in__fyj_total_money',type:'float'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_pur_in_det__fyj_shelf_life',type:'int'}},
	{col:{header:'备注', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in__fyj_memo',type:'string'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'已付款金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in__fyj_yet_money',type:'float'}},
	{col:{header:'生产日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_in_det__fyj_product_date',type:'date'}},
	{col:{header:'未付款金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_pur_in__fyj_not_money',type:'float'}},
	{col:{header:'失效日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_in_det__fyj_invalid_date',type:'date'}},
	{col:{header:'提交日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_in__fyj_audit_date',type:'date'}},
	{col:{header:'是否对账', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_is_account',type:'string'}},
	{col:{header:'备注', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__fyj_det_memo',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_product_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in__fyj_edit_userid',type:'string'}},
	{col:{header:'供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in__fyj_supplier_id',type:'string'}},
	{col:{header:'采购订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_order_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_det_id',type:'string'}},
	{col:{header:'入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_in_id',type:'string'}},
	{col:{header:'采购明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_order_det_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in__fyj_edit_deptid',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in__fyj_sales_userid',type:'string'}},
	{col:{header:'入库库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in_det__fyj_location_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_in__fyj_house_id',type:'string'}},
	{col:{header:'是否从采购订单导入', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_in_det__is_order_imp',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_pur_in_det_imp'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}