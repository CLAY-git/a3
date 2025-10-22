Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'仓库', width:124, sortable:true}, field:{name:'fyj_work_replenish__fyj_house_name',type:'string'}},
	{col:{header:'生产单号', width:173, sortable:true}, field:{name:'fyj_work_replenish__fyj_work_code',type:'string'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'fyj_work_replenish__fyj_sales_user',type:'string'}},
	{col:{header:'补料单号', width:204, sortable:true}, field:{name:'fyj_work_replenish__fyj_replenish_code',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true}, field:{name:'fyj_work_replenish_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true}, field:{name:'fyj_work_replenish_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_work_replenish_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_work_replenish_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_work_replenish_det__fyj_unit',type:'string'}},
	{col:{header:'申请单号', width:100, sortable:true}, field:{name:'fyj_work_replenish_det__fyj_apply_code',type:'string'}},
	{col:{header:'仓库可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_house_store_plan__fyj_out_use_num',type:'float'}},
	{col:{header:'领料数量', width:153, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_replenish_det__fyj_pick_num',type:'float'}},
	{col:{header:'出库库位名称', width:143, sortable:true}, field:{name:'fyj_work_replenish_det__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'fyj_work_replenish_det__fyj_batch_code',type:'string'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_work_replenish_det__fyj_det_memo',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_work_replenish__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:129, sortable:true}, field:{name:'fyj_work_replenish__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_replenish__fyj_edit_date',type:'date'}},
	{col:{header:'申请id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_replenish_det__fyj_apply_id',type:'string'}},
	{col:{header:'生产单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_replenish__fyj_work_id',type:'string'}},
	{col:{header:'补料单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_replenish_det__fyj_replenish_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_replenish_det__fyj_det_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_replenish__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_replenish__fyj_edit_deptid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'query_fyj_work_replenish_det'
	};
	
	
	var storeNumrenderTask = function (val, metaData, record) {
    var id = record.get('fyj_work_replenish__fyj_work_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'7\',\'' + id + '\')">' + val + '</a>';
    return html;
};

var storeNumrenderTask2 = function (val, metaData, record) {
    var id = record.get('fyj_work_replenish_det__fyj_apply_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'21\',\'' + id + '\')">' + val + '</a>';
    return html;
};

var toOrder = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_work_replenish_det__fyj_replenish_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'17\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_work_replenish__fyj_work_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
     else if (cols[i].field.name == 'fyj_work_replenish_det__fyj_apply_code') {
        cols[i].col.renderer = storeNumrenderTask2;
    }else  if (cols[i].field.name == 'fyj_work_replenish__fyj_replenish_code') {
        cols[i].col.renderer = toOrder;
    }
}
		
	return new Jxstar.GridNode(config);
}