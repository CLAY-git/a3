Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'fyj_product_in__fyj_house_name',type:'string'}},
	{col:{header:'生产部门', width:100, sortable:true}, field:{name:'fyj_product_in__fyj_product_dept',type:'string'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'fyj_product_in__fyj_sales_user',type:'string'}},
	{col:{header:'入库单号', width:116, sortable:true}, field:{name:'fyj_product_in__fyj_in_code',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true}, field:{name:'fyj_product_in_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true}, field:{name:'fyj_product_in_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_product_in_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_product_in_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_product_in_det__fyj_unit',type:'string'}},
	{col:{header:'生产单号', width:120, sortable:true}, field:{name:'fyj_product_in_det__fyj_work_code',type:'string'}},
	{col:{header:'仓库可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_house_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'入库数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_in_det__fyj_in_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_in_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_in_det__fyj_money',type:'float'}},
	{col:{header:'入库库位名称', width:100, sortable:true}, field:{name:'fyj_product_in_det__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'fyj_product_in_det__fyj_batch_code',type:'string'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_product_in_det__fyj_det_memo',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_product_in__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:130, sortable:true}, field:{name:'fyj_product_in__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_in__fyj_edit_date',type:'date'}},
	{col:{header:'工单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_det__fyj_work_id',type:'string'}},
	{col:{header:'入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_det__fyj_in_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in__fyj_edit_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_in_det__fyj_det_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'query_fyj_product_in_det'
	};
	
	
	var storeNumrenderTask = function(val, metaData, record) {
     var fyj_work_id = record.get('fyj_product_in_det__fyj_work_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'7\',\''+fyj_work_id+'\')">'+ val +'</a>';
     return html;
};


var toOrder = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_product_in_det__fyj_in_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'11\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_in_det__fyj_work_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}else  if (cols[i].field.name == 'fyj_product_in__fyj_in_code') {
        cols[i].col.renderer = toOrder;
    }
}
		
	return new Jxstar.GridNode(config);
}