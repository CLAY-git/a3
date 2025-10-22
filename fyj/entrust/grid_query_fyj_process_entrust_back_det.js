Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'供应商名称', width:100, sortable:true}, field:{name:'fyj_process_entrust_back__fyj_supplier_name',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_process_entrust_back__fyj_sales_user',type:'string'}},
	{col:{header:'退货单号', width:149, sortable:true}, field:{name:'fyj_process_entrust_back__fyj_back_code',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_unit',type:'string'}},
	{col:{header:'委外单号', width:128, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_order_code',type:'string'}},
	{col:{header:'退货数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_back_det__fyj_back_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_back_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_back_det__fyj_money',type:'float'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_back_det__fyj_yet_money',type:'float'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_back_det__fyj_not_money',type:'float'}},
	{col:{header:'工序名称', width:100, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_process_name',type:'string'}},
	{col:{header:'入库单号', width:128, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_in_code',type:'string'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_det_memo',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_process_entrust_back__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_process_entrust_back__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_process_entrust_back__fyj_edit_date',type:'date'}},
	{col:{header:'委外订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_order_id',type:'string'}},
	{col:{header:'退货单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_back_id',type:'string'}},
	{col:{header:'入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_in_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_det_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back__fyj_edit_deptid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back__fyj_edit_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'query_fyj_process_entrust_back_det'
	};
	
	
	var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_process_entrust_back_det__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'8\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};
var qualityClick = function (val, metaData, record) {
    var fyj_in_id = record.get('fyj_process_entrust_back_det__fyj_in_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'9\',\'' + fyj_in_id + '\')">' + val + '</a>';
    return html;
};

var toOrder = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_process_entrust_back_det__fyj_back_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'10\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_process_entrust_back_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
    if (cols[i].field.name == 'fyj_process_entrust_back_det__fyj_in_code') {
        cols[i].col.renderer = qualityClick;
    }else  if (cols[i].field.name == 'fyj_process_entrust_back__fyj_back_code') {
        cols[i].col.renderer = toOrder;
    }
}
		
	return new Jxstar.GridNode(config);
}