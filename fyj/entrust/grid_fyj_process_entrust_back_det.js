Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'货品编码', width:150, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:179, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:137, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:154, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:48, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_unit',type:'string'}},
	{col:{header:'工序名称', width:100, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_process_name',type:'string'}},
	{col:{header:'委外单号', width:157, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_order_code',type:'string'}},
	{col:{header:'入库单号', width:151, sortable:true}, field:{name:'fyj_process_entrust_back_det__fyj_in_code',type:'string'}},
	{col:{header:'*退货数量', width:100, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_back_det__fyj_back_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_back_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_back_det__fyj_money',type:'float'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_back_det__fyj_yet_money',type:'float'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_entrust_back_det__fyj_not_money',type:'float'}},
	{col:{header:'工序编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_process_code',type:'string'}},
	{col:{header:'备注', width:191, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_process_entrust_back_det__fyj_det_memo',type:'string'}},
	{col:{header:'是否对账', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_is_account',type:'string'}},
	{col:{header:'委外订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_order_det_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_det_id',type:'string'}},
	{col:{header:'委外订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_order_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_product_id',type:'string'}},
	{col:{header:'退货单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_back_id',type:'string'}},
	{col:{header:'工序id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_process_id',type:'string'}},
	{col:{header:'入库明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_in_det_id',type:'string'}},
	{col:{header:'入库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_entrust_back_det__fyj_in_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_process_entrust_back_det'
	};
	
	config.param.substat = true;

	config.eventcfg = {

    dataImportParam: function (srcNodeId) {
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_supplier_id = pform.get('fyj_process_entrust_back__fyj_supplier_id');
        options = {
            whereSql: 'fyj_process_entrust_in.fyj_supplier_id = ?',
            whereValue: fyj_supplier_id,
            whereType: 'string',
        };
        return options;
    }
}

config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    //表格编辑后事件
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_process_entrust_back_det__fyj_back_num' || e.field == 'fyj_process_entrust_back_det__fyj_price') {
            var fyj_in_num = e.record.get('fyj_process_entrust_back_det__fyj_back_num'); //入库数量
            var fyj_price = e.record.get('fyj_process_entrust_back_det__fyj_price'); //单价
			if (!fyj_in_num || fyj_in_num.length <= 0||parseFloat(fyj_in_num) <= 0) {
				e.record.set('fyj_process_entrust_back_det__fyj_back_num', '0');
				fyj_in_num = e.record.get('fyj_process_entrust_back_det__fyj_back_num'); //采购数量
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_process_entrust_back_det__fyj_price', '0');
				fyj_price = e.record.get('fyj_process_entrust_back_det__fyj_price'); //采购数量
			}
            e.record.set('fyj_process_entrust_back_det__fyj_money', parseFloat(fyj_in_num) * parseFloat(fyj_price));
        }
    });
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

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_process_entrust_back_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
    if (cols[i].field.name == 'fyj_process_entrust_back_det__fyj_in_code') {
        cols[i].col.renderer = qualityClick;
    }
}
		
	return new Jxstar.GridNode(config);
}